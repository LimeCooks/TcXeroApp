import { afterEach, expect, test, vi } from "vitest";
import { getHealth } from "../src/api/health.js";

afterEach(() => {
  vi.unstubAllGlobals();
});

function mockResponse(body: string, status = 200) {
  const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
    new Response(body, { status }),
  );
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

test("requests health and returns validated data", async () => {
  const fetchMock = mockResponse('{"status":"ok","extra":"ignored"}');
  const controller = new AbortController();

  await expect(getHealth(controller.signal)).resolves.toEqual({ status: "ok" });

  expect(fetchMock).toHaveBeenCalledWith("/api/health/live", {
    signal: controller.signal,
    cache: "no-store",
  });
});

test("rejects an HTTP failure before parsing its body", async () => {
  mockResponse("Service unavailable", 503);

  await expect(getHealth()).rejects.toThrow("API health request failed (503)");
});

test.each([null, {}, [], { status: "bad" }])(
  "rejects invalid data: %j",
  async (body) => {
    mockResponse(JSON.stringify(body));
    await expect(getHealth()).rejects.toThrow("Invalid API health response");
  },
);

test("rejects malformed JSON", async () => {
  mockResponse("not JSON");
  await expect(getHealth()).rejects.toThrow();
});
