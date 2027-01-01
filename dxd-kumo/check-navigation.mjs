// Compatibility entry for projects using the M3 navigation checks.
import { audit } from './cli/audit.mjs';
audit(process.argv.slice(2),true);
