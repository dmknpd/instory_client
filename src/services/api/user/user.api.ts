import { ApiResponse } from "@/src/types/Response.type";
import api from "../api";

export const userApi = {
  uploadAvatar: (formData: FormData) =>
    api.patch<ApiResponse>("/users/me/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};
