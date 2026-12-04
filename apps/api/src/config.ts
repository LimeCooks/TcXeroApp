import { z } from "zod";

const configSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]),
  HOST: z.string().trim().min(1),
  PORT: z.coerce.number().int().min(1).max(65535),
});

export type AppConfig = z.infer<typeof configSchema>;

export function readConfig(env: NodeJS.ProcessEnv): AppConfig {
  const result = configSchema.safeParse(env);

  if (!result.success) {
    const fields = result.error.issues
      .map((issue) => issue.path.join("."))
      .join(", ");

    throw new Error(`Invalid server configuration: ${fields}`);
  }

  return result.data;
}