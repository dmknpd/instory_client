"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Camera } from "lucide-react";
import { User } from "@/src/types/User.type";
import { Avatar } from "./Avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { MediaUploadField } from "@/src/components/molecule/MediaUploadField";
import { useUploadAvatar } from "@/src/hooks/useUser";
import {
  AvatarSchema,
  AvatarFormData,
} from "@/src/services/validation/user/avatar.schema";

interface EditableAvatarProps {
  user: User;
}

export const EditableAvatar = ({ user }: EditableAvatarProps) => {
  const [open, setOpen] = useState(false);
  const uploadAvatar = useUploadAvatar();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AvatarFormData>({
    resolver: zodResolver(AvatarSchema),
  });

  const onSubmit = (data: AvatarFormData) => {
    uploadAvatar.mutate(data, {
      onSuccess: () => {
        setOpen(false);
        reset();
      },
      onError: () => {
        reset();
      },
    });
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      reset();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="relative group cursor-pointer rounded-full border-0 bg-transparent p-0"
        >
          <Avatar user={user} />
          <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera className="w-8 h-8 text-white" />
          </div>
        </button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Change avatar</DialogTitle>
            <DialogDescription>
              Choose an image file to upload as your new avatar.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <Controller
              name="avatar"
              control={control}
              render={({ field }) => (
                <MediaUploadField
                  id="avatar-upload"
                  label="Avatar image"
                  accept="image/*"
                  error={errors.avatar?.message}
                  selectedFile={field.value ?? null}
                  onFileSelect={(file) => field.onChange(file)}
                />
              )}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={uploadAvatar.isPending}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={uploadAvatar.isPending}>
              Upload
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
