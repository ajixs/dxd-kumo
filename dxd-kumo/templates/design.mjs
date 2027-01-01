// Nominal px at a 16px root. Renderer, CLI and browser checks use the same scale.
export const densities = {
  compact:     {control:32, cell:6,  field:12, section:16, wide:20, icon:16},
  default:     {control:36, cell:12, field:16, section:20, wide:24, icon:20},
  comfortable: {control:40, cell:16, field:20, section:24, wide:32, icon:20}
};
export const compositions = {
  dashboard: {layout:'analysis', regions:['header','metrics','analysis'], surface:'divider', cap:1152},
  'resource-table': {layout:'stack', regions:['header','toolbar','records','pagination'], surface:'plain', cap:1152},
  requirements: {layout:'split', regions:['header','detail','history'], surface:'divider', cap:1152},
  'task-form': {layout:'stack', regions:['header','fields','actions'], surface:'plain', cap:576},
  settings: {layout:'stack', regions:['header','preferences','actions'], surface:'divider', cap:672}
};
// Container widths, not viewport widths. One grid item always occupies the whole row.
export const grids = {
  stack: [[0,1]],
  analysis: [[0,1],[736,2]],
  split: [[0,1],[896,2]],
  compare: [[0,1],[640,2]],
  trio: [[0,1],[640,2],[1024,3]]
};
export function densityName(name) {
  if (typeof name !== 'string' || !Object.hasOwn(densities,name))
    throw Error('Pilih density compact, default atau comfortable.');
  return name;
}
export function frameStyle(name) {
  const scale = densities[densityName(name)];
  return Object.entries(scale).map(([key,px]) => '--kumo-'+key+':'+px/16+'rem').join(';');
}
