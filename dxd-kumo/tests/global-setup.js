// Runs once in the main process, before any test worker is spawned, so the
// workers inherit TZ from here.
//
// The suite derives calendar days with `toISOString()`, which only lines up
// with the local calendar when the process runs UTC. The original Linux host
// was UTC; a UTC+7 machine shifts every date by one day. Setting it in
// `test.env` is not enough — that lands in the worker's sandboxed `process.env`
// for the `vmThreads` pool, which the Date implementation never reads.
export default function setup() {
  process.env.TZ = 'UTC';
}
