import { ApiResponse } from "@/src/types/Response.type";
import { User } from "@/src/types/User.type";
import api from "@/src/services/api/api";

export const userApi = {
  getUser: (id: number) => api.get<ApiResponse<User>>(`/users/${id}`),

  uploadAvatar: (formData: FormData) =>
    api.patch<ApiResponse>("/users/me/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};
