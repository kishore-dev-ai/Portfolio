const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const nextCli = path.join(projectRoot, 'node_modules', 'next', 'dist', 'bin', 'next');
const wasmPackage = path.join(projectRoot, 'node_modules', '@next', 'swc-wasm-nodejs');

if (!fs.existsSync(nextCli)) {
  console.error('Next.js is not installed. Run `npm install` from the project root first.');
  process.exit(1);
}
const needsWindowsWasm = process.platform === 'win32';
if (needsWindowsWasm && !fs.existsSync(wasmPackage)) {
  console.error('The matching WebAssembly compiler is missing. Run `npm install` from the project root first.');
  process.exit(1);
}

// This Windows computer blocks the native SWC addon; use its matching local WASM build.
// Linux deployments use Next.js's native compiler and do not inherit Windows test flags.
const env = { ...process.env };
if (needsWindowsWasm) {
  env.NEXT_TEST_WASM_DIR = wasmPackage;
  env.NEXT_TEST_WASM = '1';
}
const result = spawnSync(process.execPath, [nextCli, ...process.argv.slice(2)], {
  cwd: projectRoot,
  env,
  stdio: 'inherit',
});

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}
process.exit(result.status ?? 1);
