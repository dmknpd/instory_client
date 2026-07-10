import { ApiResponse } from "@/src/types/Response.type";
import { User } from "@/src/types/User.type";
import api from "@/src/services/api/api";

export const userApi = {
  getUser: (id: number) => {
    return api.get<ApiResponse<User>>(`/users/${id}`);
  },

  uploadAvatar: (formData: FormData) => {
    return api.patch<ApiResponse>("/users/me/avatar", formData);
  },
};
