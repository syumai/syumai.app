import { spawn, spawnSync } from "node:child_process";
import { watch } from "node:fs";

function build(task) {
  return spawnSync("npm", ["run", task], { stdio: "inherit" }).status === 0;
}

if (!build("build")) process.exit(1);

const server = spawn("cf", ["dev", "--", "--assets", "dist"], { stdio: "inherit" });
server.on("exit", code => process.exit(code ?? 1));

let timer;
for (const dir of ["src", "public"]) {
  watch(dir, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(build, 100, "generate");
  });
}
