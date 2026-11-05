import { cn } from '../../utils/cn.js';

export const KUMO_DROPDOWN_VARIANTS = {
  variant: {
    default: { classes: '', description: 'Default dropdown item appearance' },
    danger: {
      classes: 'text-kumo-danger data-[highlighted]:bg-kumo-danger/5 data-[highlighted]:text-kumo-danger',
      description: 'Destructive action item',
    },
  },
};

export const KUMO_DROPDOWN_DEFAULT_VARIANTS = { variant: 'default' };

export const DROPDOWN_AUTO_INSET_CLASS = 'group-has-[[data-kumo-part=icon]]/menu:not-has-[[data-kumo-part=icon]]:pl-8';

export const DROPDOWN_MENU_ROW_CLASSES = cn(
  'relative flex cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-base outline-hidden select-none',
  'focus:text-kumo-default focus-visible:ring-2 focus-visible:ring-kumo-brand',
  'data-[highlighted]:bg-kumo-tint',
  'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
  DROPDOWN_AUTO_INSET_CLASS,
);

export function dropdownVariants({ variant = 'default' } = {}) {
  return KUMO_DROPDOWN_VARIANTS.variant[variant]?.classes ?? KUMO_DROPDOWN_VARIANTS.variant.default.classes;
}
