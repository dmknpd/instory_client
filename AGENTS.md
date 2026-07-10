# Instory Client — Agent Guide

> Architecture patterns, layers and components. For AI agents and developers.

---

## ⚠️ Critical Rules

- **NEVER use `any` type.** Always use explicit TypeScript types, `unknown` when truly uncertain, or properly defined generics. `any` is forbidden in all code.
- **NEVER commit code.** Do not run `git commit` or any commit-related commands. Only the user decides when and what to commit.
- **Use English for all code comments.** This applies to inline comments (`//` and `/* */`), JSDoc, and comments in `.ts` and `.md` files under `src/`.

---

## 1. Overall Architecture

```
                     ┌─────────────────────────┐
                     │   Next.js App Router     │
                     │   (pages, layouts)       │
                     └───────────┬─────────────┘
                                 │
              ┌──────────────────┼──────────────────┐
              ▼                  ▼                   ▼
    ┌─────────────┐    ┌──────────────┐    ┌──────────────┐
    │  components/ │    │    hooks/     │    │  providers/   │
    │  pages/      │───▶│  useStory()   │───▶│ QueryProvider │
    │  organisms/  │    │  useAuth()    │    └──────────────┘
    │  molecule/   │    │  useComment() │
    │  atom/       │    └──────┬───────┘
    │  ui/         │           │
    └─────────────┘           │
                              ▼
                     ┌──────────────┐     ┌───────────────┐
                     │ services/api/ │────▶│     fetch      │
                     │  auth.api.ts  │     │  (isomorphic,  │
                     │  story.api.ts  │     │  interceptors  │
                     └──────────────┘     │   + refresh)   │
                                           └───────────────┘
                              ▲
                     ┌──────────────┐
                     │ validation/   │
                     │  *.schema.ts  │ (zod)
                     └──────────────┘
```

**Stack:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4 + @tanstack/react-query + react-hook-form + zod + radix-ui + lucide-react + react-hot-toast

**Routing:** All pages have a thin wrapper `app/.../page.tsx` → delegate to `components/pages/...`. This allows testing page components in isolation.

**Theme:** Dark by default (`<html class="dark">`), with full light/dark switching via CSS custom properties (`oklch`). Tailwind 4 + `tw-animate-css`.

---

## 2. Layers and Patterns

### 2.1 API Layer (`src/services/api/`)

**File:** `src/services/api/api.ts` — isomorphic fetch client with environment-aware auth.

- Uses native `fetch` (works on both server and client)
- On server: reads auth from `cookies()` + `headers()` (set by middleware)
- On client: reads auth from `js-cookie` + `useTokenStore`
- Handles 401 → refresh → retry (client only)
- Returns parsed JSON body directly — no `const { data }` destructuring needed
- Server components can call API modules directly for `prefetchQuery` / `prefetchInfiniteQuery` — no separate server query layer needed

```ts
// Naming pattern: <entity>.api.ts, exports an object with methods
// ALL methods unpack axios { data } — return ApiResponse<T> / PaginatedResponse<T> directly
export const storyApi = {
  // GET
  getStoriesPaginated: async (page, limit, sortDir, userId?) => {
    const { data } = await api.get<PaginatedResponse<Story[]>>(...);
    return data;
  },
  // POST — same pattern, unpacks and returns ApiResponse<T>
  createStory: async (formData: FormData) => {
    const { data } = await api.post<ApiResponse<{ id: number }>>(...);
    return data;
  },
  // DELETE — same pattern
  deleteStory: async (id: number) => {
    const { data } = await api.delete<ApiResponse>(...);
    return data;
  },
};
```

**Key rules:**

- **All methods** unpack `{ data }` from axios — return ready `ApiResponse<T>` / `PaginatedResponse<T>`. Hooks and components receive clean data, never raw axios.
- **Hooks' `onSuccess`** receives the unpacked `ApiResponse<T>` directly → access `data.message` (not `data.data.message`).
- **FormData:** do **not** manually set `Content-Type: multipart/form-data` — axios handles it automatically for FormData. Some places in the project still set it (legacy), new code should omit the header.
- **Response types:** `ApiResponse<T>` (message + data) and `PaginatedResponse<T>` (adds pagination: {total, page, totalPages, limit}).

**Interceptor logic (built into `api.ts`):**

- **Request:** adds `Authorization: Bearer <accessToken>` from localStorage.
- **Response success:** if response contains `data.data.accessToken` — stores it.
- **Response 401:** performs a single refresh request (`/auth/refresh`) with refreshToken from httpOnly cookie, stores new accessToken, retries the original request. If refresh fails — redirect to `/login`.
- **Race condition:** `refreshPromise` ensures multiple simultaneous 401s don't create a race.

**Response types (`src/types/`):**
| File | Contains |
|------|----------|
| `Response.type.ts` | `ApiResponse<T>`, `PaginatedResponse<T>` |
| `Story.type.ts` | `Story`, `Page`, `Media`, `Comment` |
| `User.type.ts` | `User` |

---

### 2.2 Validation/Schema Layer (`src/services/validation/`)

**Zod** schemas. Each entity has its own folder.

**Pattern:**

```ts
// src/services/validation/story/page.schema.ts
export const pageSchema = z.object({ ... });         // API-facing (clean data)
export const storyPageFormSchema = pageSchema.extend({
  media: z.file().nullable(),                        // Form-facing (with files)
});
// Partial schema for update:
export const updatePageSchema = pageSchema.partial();
// Super-refine for custom validation:
export const createStoryPageFormSchema = storyPageFormSchema.superRefine(...);

export type PageFormData = z.infer<typeof pageSchema>;
```

**Rules:**

- Separate API-facing schema (clean data) from Form-facing schema (with `z.file()`, `nullable()`).
- Use `.partial()` for update schemas.
- Use `.superRefine()` on form schemas for required files or custom checks.
- Naming: `<entity>/<action>.schema.ts` → export `<action>Schema` + `<Action>FormData`.

**All schemas:**
| File | Exports |
|------|---------|
| `auth/login.schema.ts` | `loginSchema`, `LoginFormData` |
| `auth/register.schema.ts` | `registerSchema`, `RegisterFormData` |
| `auth/forgot-password.schema.ts` | `forgotPasswordSchema`, `ForgotPasswordFormData` |
| `auth/reset-password.schema.ts` | `resetPasswordSchema`, `ResetPasswordFormData` |
| `story/story.schema.ts` | `createStorySchema`, `createStoryFormSchema`, `CreateStoryFormData`, `CreateStoryFormDataWithFiles` |
| `story/page.schema.ts` | `pageSchema`, `storyPageFormSchema`, `createStoryPageFormSchema`, `updatePageSchema`, `updateStoryPageFormSchema` + all types |
| `story/comment.schema.ts` | `commentSchema`, `CommentFormData` |
| `user/avatar.schema.ts` | `AvatarSchema`, `AvatarFormData` |

---

### 2.3 Hooks Layer (`src/hooks/`)

**All hooks are built on `@tanstack/react-query`.** QueryClient is created in `QueryProvider` and wraps the entire app.

#### Query Key Factory Pattern

```ts
// src/hooks/story/useStory.ts
export const storyKeys = {
  all: ["story"] as const,
  lists: () => [...storyKeys.all, "list"] as const,
  list: (page, limit, sortDir, userId?) =>
    [...storyKeys.lists(), { page, limit, sortDir, userId }] as const,
  infiniteLists: () => [...storyKeys.all, "list", "infinite"] as const,
  infiniteList: (limit, sortDir, userId?) =>
    [...storyKeys.infiniteLists(), { limit, sortDir, userId }] as const,
  details: () => [...storyKeys.all, "detail"] as const,
  detail: (id: number) => [...storyKeys.details(), id] as const,
};
```

**This is mandatory for every module!** Keys are needed for `invalidateQueries` and `removeQueries`.

#### Cache time defaults

```ts
const cacheTime = {
  staleTime: 1000 * 60 * 5, // 5 min
  gcTime: 1000 * 60 * 10, // 10 min
};
```

#### Mutations

```ts
export const useCreateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ storyId, pageId, content }) =>
      commentApi.createComment(storyId, pageId, content),
    onSuccess: (data) => {
      const { id: pageId } = data.data.page!;
      const { id: storyId } = data.data.page!.story;
      queryClient.invalidateQueries({
        queryKey: commentKeys.byPage(storyId, pageId),
      });
    },
    onError: (error) => {
      console.error("Create comment error:", error);
      toast.error("Failed to create comment");
    },
  });
};
```

**Mutation rules:**

- `mutationFn` takes a single argument (object with required fields).
- `onSuccess` invalidates **only the needed** query keys (not everything).
- **Success toasts:** only for primary actions — login, register, logout, create/delete/update/publish story. Minor actions (like, comment, avatar, page changes, mark-as-read) get no success toast — the UI update is feedback enough.
- **Error toasts:** always present — every `onError` must show `toast.error(...)`.
- Errors are logged to console.

#### Infinite Queries

```ts
export const useStoriesInfinite = ({ limit = 20, sortDir = "DESC", ... }) => {
  return useInfiniteQuery({
    queryKey: storyKeys.infiniteList(limit, sortDir, userId),
    queryFn: ({ pageParam }) =>
      storyApi.getStoriesPaginated(pageParam, limit, sortDir, userId),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    ...cacheTime,
    enabled,
  });
};
```

**Infinite query rules:**

- `getNextPageParam` returns `page + 1` or `undefined`.
- In component: `data?.pages.flatMap(p => p.data)` to get a flat array.

#### Composite hooks

```ts
// Combines useMe + useStory to check authorship
export function useAuthor(storyId: number) {
  const { user, isPending } = useMe();
  const { data, isLoading, error } = useStory(storyId);
  return { isAuthor: user?.id === data?.data?.author.id, isLoading, story, error };
}

// Adds redirect if not author
export function useAuthorGuard(storyId, options?) {
  const { isAuthor, isLoading, story } = useAuthor(storyId);
  useEffect(() => {
    if (!isLoading && story && !isAuthor) router.push(redirectTo);
  }, ...);
  return { isAuthor, isLoading, story };
}
```

#### All hooks catalog:

| File                        | Exports                                                                                                                                                | Type                        |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| `hooks/auth/useAuth.ts`     | `useMe`, `useLogin`, `useRegister`, `useLogout`, `useConfirmEmail`, `useRequestPasswordReset`, `useValidateResetToken`, `useResetPassword`, `authKeys` | Query + Mutation            |
| `hooks/story/useStory.ts`   | `useCreateStory`, `useCreatePage`, `useStoriesPaginated`, `useStoriesInfinite`, `useStory`, `useDeleteStory`, `storyKeys`                              | Query + Infinite + Mutation |
| `hooks/story/useComment.ts` | `useCommentsInfinite`, `useCreateComment`, `useUpdateComment`, `useDeleteComment`, `commentKeys`                                                       | Infinite + Mutation         |
| `hooks/story/usePage.ts`    | `useDeletePage`, `useUpdatePage`                                                                                                                       | Mutation                    |
| `hooks/story/useAuthor.ts`  | `useAuthor`                                                                                                                                            | Composite                   |
| `hooks/user/useUser.ts`     | `useUser`, `useUploadAvatar`, `userKeys`                                                                                                               | Query + Mutation            |
| `hooks/useAuthorGuard.ts`   | `useAuthorGuard`                                                                                                                                       | Composite + redirect        |

---

### 2.4 Component Layer — Atomic Design

```
components/
├── ui/           # Primitives (shadcn/ui): Button, Input, Card, Dialog, Spinner, etc.
├── atom/         # Simplest self-contained components
├── molecule/     # Composite components (2+ atoms/UI primitives)
├── organisms/    # Large blocks (header, media viewer, reusable layout units)
└── pages/        # Composition of organisms into a full page, data management
```

#### 2.4.1 UI components (`src/components/ui/`)

Shadcn/ui primitives. All use `cn()` for class merging.

| Component                                 | Notes                                                                                                                         |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `Button`                                  | `variant`, `size`, `asChild`, **`isLoading`** (shows spinner instead of children), automatically `disabled` when loading      |
| `Dialog`                                  | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` |
| `Card`                                    | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `CardAction`                               |
| `Field*`                                  | `Field`, `FieldLabel`, `FieldError`, `FieldGroup`, `FieldSet`, `FieldDescription` — form layout system                        |
| `Spinner`                                 | `Loader2Icon` from lucide with `animate-spin`                                                                                 |
| `Input`, `Textarea`, `Label`, `Separator` | Standard                                                                                                                      |

#### 2.4.2 Atom components (`src/components/atom/`)

General-purpose, reusable atoms:

| Component                | Purpose                                                                             | Props                                                  |
| ------------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `Loader`                 | Full-screen spinner (`variant="page"`) or inline (`variant="inline"`)               | `size`, `variant`                                      |
| `ErrorMessage`           | Full-screen or inline error display                                                 | `message`, `variant`                                   |
| `InfiniteScrollSentinel` | IntersectionObserver, triggers `onIntersect` on scroll, shows Loader while fetching | `onIntersect`, `isLoading`, `enabled`                  |
| `NavLink`                | Wrapper over `next/link` with optional button rendering (`asButton`)                | `href`, `children`, `className`, `asButton`, `variant` |
| `UserMenuItem`           | Dropdown menu item with icon, label and link                                        | `href`, `icon`, `children`                             |

#### 2.4.3 Molecule components (`src/components/molecule/`)

General-purpose, reusable molecules built from atoms and UI primitives:

| Component             | Purpose                                                                                                  |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| `FormField<T>`        | Controller + Input + FieldLabel + FieldError. Generic over form type.                                    |
| `FormTextarea<T>`     | Controller + Textarea + FieldLabel + FieldError. Generic.                                                |
| `FileField`           | File input with label and error display. No react-hook-form dependency.                                  |
| `MediaUploadField<T>` | Controller + FileField + ClickableMedia (instant preview). Generic.                                      |
| `ConfirmModal`        | Confirmation dialog with onConfirm/onCancel callbacks. Supports destructive variant.                     |
| `Avatar`              | User avatar (img or placeholder SVG). **Always use this — never inline `<img>` or `<svg>` for avatars.** |
| `EditableAvatar`      | Avatar + Dialog with MediaUploadField for changing avatar.                                               |
| `UserMenu`            | Dropdown menu triggered by username, with UserMenuItem entries.                                          |

#### 2.4.4 Organism components (`src/components/organisms/`)

General-purpose, reusable organisms:

| Component        | Purpose                                                                                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Header`         | Sticky header with logo, user info, navigation actions.                                                                                                                         |
| `MediaViewer`    | Full-screen image/video viewer (Esc to close, resume video position).                                                                                                           |
| `ClickableMedia` | Inline media display that opens full-screen MediaViewer on click. Supports both `url` (remote) and `file` (local blob) sources. Renders image or video based on `isVideo` prop. |

#### 2.4.5 Page components (`src/components/pages/`)

Page components compose organisms, load data, and handle loading/error/empty states.

```tsx
// Standard page pattern:
export function EntityListPage() {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useEntityInfinite();

  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage />;

  const items = data?.pages.flatMap((page) => page.data) ?? [];
  const canLoadMore = hasNextPage && !isFetchingNextPage;

  return (
    <>
      <EntityList items={items} />
      <InfiniteScrollSentinel
        onIntersect={fetchNextPage}
        isLoading={isFetchingNextPage}
        enabled={canLoadMore}
      />
      {!hasNextPage && items.length > 0 && (
        <p className="text-center text-gray-500 py-6">All items loaded</p>
      )}
    </>
  );
}
```

**Mandatory pattern:** loading → `<Loader />`, error → `<ErrorMessage />`, empty list → separate message.

---

## 3. How to Create a New Feature (Step by Step)

### 3.1 Adding a "Like" entity

**1. Types** — `src/types/Like.type.ts`:

```ts
export interface Like {
  id: number;
  userId: number;
  storyId: number;
  createdAt: string;
}
```

**2. API** — `src/services/api/story/like.api.ts`:

```ts
import { ApiResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";

export const likeApi = {
  toggleLike: async (storyId: number) => {
    const { data } = await api.post<ApiResponse<{ liked: boolean }>>(
      `/stories/${storyId}/like`,
    );
    return data;
  },
  getLikes: async (storyId: number) => {
    const { data } = await api.get<
      ApiResponse<{ count: number; liked: boolean }>
    >(`/stories/${storyId}/like`);
    return data;
  },
};
```

**3. Schema** (only if there's a form) — `src/services/validation/story/like.schema.ts`:

```ts
// Usually not needed for toggle (no form), but if needed:
import { z } from "zod";
export const likeSchema = z.object({ storyId: z.number() });
export type LikeFormData = z.infer<typeof likeSchema>;
```

**4. Hooks** — `src/hooks/story/useLike.ts`:

```ts
"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { likeApi } from "@/src/services/api/story/like.api";
import toast from "react-hot-toast";

export const likeKeys = {
  all: ["like"] as const,
  byStory: (storyId: number) => [...likeKeys.all, storyId] as const,
};

export const useLike = (storyId: number) => {
  return useQuery({
    queryKey: likeKeys.byStory(storyId),
    queryFn: () => likeApi.getLikes(storyId),
    staleTime: 1000 * 60 * 2,
  });
};

export const useToggleLike = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (storyId: number) => likeApi.toggleLike(storyId),
    onSuccess: (data, storyId) => {
      queryClient.invalidateQueries({ queryKey: likeKeys.byStory(storyId) });
      toast.success(data.message);
    },
    onError: () => toast.error("Failed to toggle like"),
  });
};
```

**5. Component** — `src/components/molecule/story/LikeButton.tsx`:

```tsx
"use client";
import { HeartIcon } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useLike, useToggleLike } from "@/src/hooks/story/useLike";

export function LikeButton({ storyId }: { storyId: number }) {
  const { data, isLoading } = useLike(storyId);
  const { mutate: toggle, isPending } = useToggleLike();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => toggle(storyId)}
      isLoading={isPending || isLoading}
    >
      <HeartIcon
        className={data?.data?.liked ? "fill-red-500 text-red-500" : ""}
      />
      {data?.data?.count ?? 0}
    </Button>
  );
}
```

**6. Page update usually not needed** — LikeButton is added to the appropriate organism/molecule.

---

## 4. Forms and Validation (react-hook-form + zod)

### Standard form pattern

```tsx
// 1. Imports
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { FieldGroup } from "@/src/components/ui/field";
import { FormField } from "@/src/components/molecule/FormField";
import { handleApiError } from "@/src/lib/utils";

// 2. Form hook
const form = useForm<MyFormData>({
  resolver: zodResolver(mySchema),
  defaultValues: { ... },
});

// 3. Submit handler
function onSubmit(data: MyFormData) {
  mutation.mutate(data, {
    onError: (error) => handleApiError(error, form, "Fallback error message"),
  });
}

// 4. JSX
<form onSubmit={form.handleSubmit(onSubmit)}>
  <FieldGroup>
    <FormField control={form.control} name="field1" label="Field 1" />
    <FormTextarea control={form.control} name="field2" label="Field 2" />
    <MediaUploadField control={form.control} name="media" id="media" label="Media" />
    <Button type="submit" isLoading={isPending}>Submit</Button>
  </FieldGroup>
</form>
```

**`handleApiError`** — unpacks `error.response.data.errors` and sets per-field errors via `form.setError()`, also shows a toast for the general message.

---

## 5. Utilities (`src/lib/`)

| File             | Exports                                                                                                                       |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `utils.ts`       | `cn()` — merge Tailwind classes via clsx + twMerge; `formatDate()` — date formatting; `handleApiError()` — form error handler |
| `story/utils.ts` | `buildPublicUrl()` — CloudFront URL for media; `buildSrcSet()` — srcSet for responsive images                                 |

---

## 6. Styling

- **Tailwind 4** with `@theme inline` (CSS custom properties via `oklch`).
- **Dark/light:** `<html class="dark">` by default. Variables overridden in `.dark`.
- **Always use `cn()`** for conditional classes.
- **Animations:** `tw-animate-css` for dialog animations.
- **Font:** Poppins (400, 500, 700) as CSS variable `--font-poppins`.

---

## 7. Middleware (Route Protection)

`src/middleware.ts` — checks `refreshToken` cookie:

- **No refreshToken** → redirect to `/login` (except auth pages).
- **Has refreshToken on auth page** → redirect to `/`.
- Auth pages (under-protected): `/login`, `/register`, `/reset-password`, `/forgot-password`, `/confirm`.

---

## 8. General-Purpose Reusable Components (Catalog)

### Frequently used (use in every new component)

| Component                           | When to use                            |
| ----------------------------------- | -------------------------------------- |
| `Loader`                            | Always when data is loading            |
| `ErrorMessage`                      | Always on load error                   |
| `InfiniteScrollSentinel`            | Any infinite-scroll list               |
| `NavLink`                           | Instead of raw `<Link>` from next/link |
| `FormField<T>`                      | Any text input in a form               |
| `FormTextarea<T>`                   | Any textarea in a form                 |
| `MediaUploadField<T>`               | Any media upload with preview          |
| `ConfirmModal`                      | Any delete/action confirmation         |
| `Button` (with `isLoading`)         | Always for submit buttons              |
| `Card`, `CardHeader`, `CardContent` | Any card or form wrapper               |
| `FieldGroup`                        | Grouping fields in a form              |

### General-purpose heavy components

| Component        | Purpose                                                                                                         |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| `ClickableMedia` | Display media (img/video) with full-screen expand capability. Supports both remote `url` and local `file` blob. |
| `MediaViewer`    | Full-screen media viewer (used by ClickableMedia internally)                                                    |
| `Avatar`         | User avatar display. **Always use this — never inline `<img>` or `<svg>` for avatars.**                         |
| `EditableAvatar` | Avatar with change capability (dialog-based)                                                                    |

---

## 9. Checklist When Creating New Code

- [ ] Types placed in `src/types/`.
- [ ] API functions in `src/services/api/<entity>/`.
- [ ] Zod schema in `src/services/validation/<entity>/` (if there's a form).
- [ ] Hooks in `src/hooks/<entity>/` with query key factory.
- [ ] Component in the correct atomic design folder.
- [ ] Loading → `<Loader />`, Error → `<ErrorMessage />`.
- [ ] Mutations invalidate only the needed query keys.
- [ ] Error toasts in every mutation's `onError`. Success toasts only for primary actions.
- [ ] `handleApiError` for server validation error handling.
- [ ] `cn()` for conditional classes.
- [ ] Page component in `components/pages/`, route in `app/` — thin wrapper.
