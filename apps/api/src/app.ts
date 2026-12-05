import express, { type Response } from "express";
import type { HealthResponse } from "shared";

export function createApp() {
  const app = express();

  app.disable("x-powered-by");

  app.get("/api/health/live", (_request, response: Response<HealthResponse>) => {
    response.set("Cache-Control", "no-store");
    response.status(200).json({ status: "ok" });
  });

  return app;
}
