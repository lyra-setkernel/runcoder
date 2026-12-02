// Loaded into runcoder with --import by a test: once the fake service exists, an error nothing
// catches (an unhandled rejection), as a bug in runcoder would raise. Other node processes (the
// fake gcloud) are left alone.
import { existsSync } from "node:fs";
import { join } from "node:path";

if (/runcoder\.mjs$/.test(process.argv[1] ?? "")) {
  const timer = setInterval(() => {
    if (!existsSync(join(process.env.FAKE_DIR, "svc-us-central1"))) return;
    clearInterval(timer);
    Promise.reject(new Error("fake unexpected error"));
  }, 100);
  timer.unref();
}
