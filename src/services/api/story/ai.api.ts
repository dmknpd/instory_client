import { ApiResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";

export const aiApi = {
  generateDescription: async (formData: FormData) => {
    const { data } = await api.post<ApiResponse<{ description: string }>>(
      "/stories/generate-description",
      formData,
    );
    return data;
  },

  generateTitle: async (formData: FormData) => {
    const { data } = await api.post<ApiResponse<{ title: string }>>(
      "/stories/generate-title",
      formData,
    );
    return data;
  },
};
