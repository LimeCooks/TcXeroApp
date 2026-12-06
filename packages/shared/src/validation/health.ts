import type { HealthResponse } from "../types/health.js";

export function parseHealthResponse(value: unknown): HealthResponse {
  if (
    typeof value !== "object" ||
    value === null ||
    !("status" in value) ||
    value.status !== "ok"
  ) {
    throw new Error("Invalid API health response");
  }

  return { status: value.status };
}
