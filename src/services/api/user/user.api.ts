import { ApiResponse } from "@/src/types/Response.type";
import { User } from "@/src/types/User.type";
import api from "@/src/services/api/api";

export const userApi = {
  getUser: async (id: number) => {
    const { data } = await api.get<ApiResponse<User>>(`/users/${id}`);
    return data;
  },

  uploadAvatar: async (formData: FormData) => {
    const { data } = await api.patch<ApiResponse>("/users/me/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  },
};
