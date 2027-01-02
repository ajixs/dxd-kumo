export default {
  "description": "A date selection calendar supporting single, multiple, and range selection modes.",
  "props": [
    {
      "name": "mode",
      "type": "\"single\" | \"multiple\" | \"range\"",
      "default": "—",
      "description": "Selection mode (required)."
    },
    {
      "name": "selected",
      "type": "Date | Date[] | DateRange",
      "default": "—",
      "description": "Currently selected date(s); shape depends on mode."
    },
    {
      "name": "onChange",
      "type": "(selected) => void",
      "default": "—",
      "description": "Callback when selection changes (Kumo naming instead of react-day-picker’s onSelect)."
    },
    {
      "name": "numberOfMonths",
      "type": "number",
      "default": "1",
      "description": "Number of months to display side-by-side."
    },
    {
      "name": "disabled",
      "type": "Date | Matcher | Array",
      "default": "—",
      "description": "Dates that cannot be selected: a Date, { before }, { after }, { dayOfWeek }, a function, or an array of matchers."
    },
    {
      "name": "min",
      "type": "number",
      "default": "—",
      "description": "Range mode: minimum number of days in the range. Multiple mode: alias of max."
    },
    {
      "name": "max",
      "type": "number",
      "default": "—",
      "description": "Range mode: maximum number of days. Multiple mode: maximum number of selected dates."
    },
    {
      "name": "footer",
      "type": "Snippet",
      "default": "—",
      "description": "Content rendered below the calendar."
    },
    {
      "name": "locale",
      "type": "string",
      "default": "runtime locale",
      "description": "Intl locale for month names and weekday labels, e.g. \"id\" or \"en-US\"."
    },
    {
      "name": "month",
      "type": "Date",
      "default": "—",
      "description": "Controlled month to display; use with onMonthChange."
    },
    {
      "name": "onMonthChange",
      "type": "(month: Date) => void",
      "default": "—",
      "description": "Called when the displayed month changes via navigation or dropdowns."
    },
    {
      "name": "defaultMonth",
      "type": "Date",
      "default": "current month",
      "description": "Initial month when uncontrolled."
    },
    {
      "name": "captionLayout",
      "type": "\"label\" | \"dropdown\"",
      "default": "\"label\"",
      "description": "Caption layout; \"dropdown\" shows month and year selects."
    },
    {
      "name": "navLayout",
      "type": "\"around\" | \"after\"",
      "default": "—",
      "description": "Navigation button placement relative to the caption."
    },
    {
      "name": "showOutsideDays",
      "type": "boolean",
      "default": "numberOfMonths === 1",
      "description": "Render days outside the current month. Defaults to true for a single month."
    },
    {
      "name": "fixedWeeks",
      "type": "boolean",
      "default": "false",
      "description": "Always render six weeks per month."
    },
    {
      "name": "startMonth",
      "type": "Date",
      "default": "—",
      "description": "Earliest navigable month."
    },
    {
      "name": "endMonth",
      "type": "Date",
      "default": "—",
      "description": "Latest navigable month."
    },
    {
      "name": "weekStartsOn",
      "type": "0 | 1 | 2 | 3 | 4 | 5 | 6",
      "default": "0",
      "description": "First day of the week; 0 is Sunday."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
