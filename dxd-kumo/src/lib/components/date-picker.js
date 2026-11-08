/** DatePicker granular barrel — single-component export.
 *
 *  DatePicker is a flat component (standalone calendar engine, a replacement
 *  for upstream react-day-picker), without a compound namespace.
 */
import DatePicker from '../custom/DatePicker.svelte';

export { DatePicker };
export {
  isDateDisabled,
  getMonthMatrix,
  addMonths,
  addDays,
  diffInDays,
  isSameDay,
  isBetweenDays,
} from '../custom/date-utils.js';
