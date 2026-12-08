import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("External FastAPI connection", () => {
  it("rejects requests without a configured backend instead of inventing results", async () => {
    vi.stubEnv("VITE_API_BASE_URL", "");
    vi.resetModules();
    const { api, isApiConfigured } = await import("./client");
    const transport = vi.fn();
    api.defaults.adapter = transport;
    expect(isApiConfigured).toBe(false);
    await expect(api.get("/jobs")).rejects.toThrow("The FastAPI backend is not connected.");
    expect(transport).not.toHaveBeenCalled();
  });

  it("uses VITE_API_BASE_URL for the separate backend", async () => {
    vi.stubEnv("VITE_API_BASE_URL", "https://recruitment.example.test/api");
    vi.resetModules();
    const { api, isApiConfigured } = await import("./client");
    expect(isApiConfigured).toBe(true);
    expect(api.defaults.baseURL).toBe("https://recruitment.example.test/api");
  });
});
