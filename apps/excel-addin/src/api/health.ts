/* global fetch AbortSignal */
import { parseHealthResponse, type HealthResponse } from "shared";

export async function getHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const response = await fetch("/api/health/live", {
    signal,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`API health request failed (${response.status})`);
  }

  const data: unknown = await response.json();
  return parseHealthResponse(data);
}
