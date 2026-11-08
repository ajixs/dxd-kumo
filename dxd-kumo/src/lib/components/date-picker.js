/** DatePicker granular barrel — single-component export.
 *
 *  DatePicker adalah flat component (engine kalender mandiri, pengganti
 *  react-day-picker upstream), tanpa compound namespace.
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
