import * as path from "path";

import { runTests } from "@vscode/test-electron";

async function main() {
  try {
    // The folder containing the Extension Manifest package.json
    // Passed to `--extensionDevelopmentPath`
    const extensionDevelopmentPath = path.resolve(__dirname, "../../");

    // The path to test runner
    // Passed to --extensionTestsPath
    const extensionTestsPath = path.resolve(__dirname, "./suite");

    const launchArgs = ["--disable-extensions"];

    const binaryName =
      process.platform === "win32" ? "typos-lsp.exe" : "typos-lsp";
    const extensionTestsEnv: Record<string, string> = {};
    extensionTestsEnv.TYPOS_LSP_PATH =
      process.env.TYPOS_LSP_PATH ??
      path.resolve(extensionDevelopmentPath, "target", "debug", binaryName);

    // Download VS Code, unzip it and run the integration test
    await runTests({
      extensionDevelopmentPath,
      extensionTestsPath,
      extensionTestsEnv,
      launchArgs,
    });
  } catch (err) {
    console.error("Failed to run tests", err);
    process.exit(1);
  }
}

main();
