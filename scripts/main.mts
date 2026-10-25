import path from 'node:path';
import { $, argv, echo, glob } from 'zx';

await import('./logo.mts');

const scriptPath = path.join(import.meta.dirname, ...argv._.map(String)) + '.*';

echo(`ScriptPath = ${scriptPath}`);

const scripts = await glob(scriptPath);

for (const script of scripts) {
    echo(`Run ${script}`);
    await $`${process.execPath} ${script}`;
}
