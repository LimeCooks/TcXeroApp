import { createServer } from "node:http";
import { createApp } from "./app.js";
import { readConfig } from "./config.js";
import { logger } from "./logger.js";

function main() {
  const config = readConfig(process.env);
  const server = createServer(createApp());
  let stopping = false;

  function shutdown() {
    if (stopping) return;
    stopping = true;
    logger.info("API stopping");

    const deadline = setTimeout(() => {
      logger.fatal("API shutdown timed out");
      process.exit(1);
    }, 10_000);
    deadline.unref();

    server.close((error) => {
      clearTimeout(deadline);
      if (error) {
        logger.error({ err: error }, "API shutdown failed");
        process.exitCode = 1;
        return;
      }
      logger.info("API stopped");
    });
  }

  server.on("error", (error) => {
    logger.fatal({ err: error }, "API server failed");
    process.exitCode = 1;
    if (server.listening) shutdown();
  });

  server.listen(config.PORT, config.HOST, () => {
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
    logger.info({ host: config.HOST, port: config.PORT }, "API listening");
  });
}

try {
  main();
} catch (error) {
  logger.fatal({ err: error }, "API startup failed");
  process.exitCode = 1;
}
