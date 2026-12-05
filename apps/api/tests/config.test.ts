import { expect, test } from "vitest";
import { readConfig } from "../src/config.js";

const validSettings = {
  NODE_ENV: "development",
  HOST: " 127.0.0.1 ",
  PORT: "3001",
};

test("converts valid settings into usable values", () => {
  expect(readConfig(validSettings)).toEqual({
    NODE_ENV: "development",
    HOST: "127.0.0.1",
    PORT: 3001,
  });
});

test("rejects missing settings", () => {
  expect(() => readConfig({})).toThrow("Invalid server configuration");
});

test.each(["", "0", "65536", "3.5", "fake-secret"])(
  "rejects invalid port %j without exposing its value",
  (port) => {
    expect(() => readConfig({ ...validSettings, PORT: port })).toThrow(
      /^Invalid server configuration: PORT$/
    );
  }
);
