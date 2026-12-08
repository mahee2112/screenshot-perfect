import axios from "axios";

export const apiBaseUrl = import.meta.env["VITE_API_BASE_URL"]?.trim() ?? "";
export const isApiConfigured = Boolean(apiBaseUrl);
export const api = axios.create({
  baseURL: apiBaseUrl,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});
api.interceptors.request.use((config) => {
  if (!isApiConfigured) throw new Error("The FastAPI backend is not connected.");
  return config;
});
export function apiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) return "Please sign in to continue.";
    if (error.response?.status === 403) return "You do not have access to this information.";
    return "We could not load this information. Please try again.";
  }
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}
// Paths are supplied by callers after the FastAPI endpoint contract is confirmed.
export function createApiService(resource: string) {
  return {
    resource,
    async get<T>(path: string, params?: Record<string, string>) {
      const response = await api.get<T>(path, params ? { params } : {});
      return response.data;
    },
    async post<T>(path: string, data: unknown) {
      const response = await api.post<T>(path, data);
      return response.data;
    },
    async update<T>(path: string, data: unknown) {
      const response = await api.patch<T>(path, data);
      return response.data;
    },
    async remove(path: string) {
      await api.delete(path);
    },
  };
}
