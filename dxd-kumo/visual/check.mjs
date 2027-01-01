import { runVisual } from './run.mjs';

const candidate = process.argv[2] === '--candidate';
if (process.argv.length > (candidate ? 3 : 2)) throw Error('Gunakan tanpa argumen atau --candidate');
const result = await runVisual({candidate});
if (result.failed) process.exitCode=1;
