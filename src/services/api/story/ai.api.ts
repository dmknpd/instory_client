import { ApiResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";

export const aiApi = {
  generateDescription: (formData: FormData) => {
    return api.post<ApiResponse<{ description: string }>>(
      "/stories/generate-description",
      formData,
    );
  },

  generateTitle: (formData: FormData) => {
    return api.post<ApiResponse<{ title: string }>>(
      "/stories/generate-title",
      formData,
    );
  },
};
