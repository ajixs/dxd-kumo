const scale = [0,2,4,6,8,10,12,14,16,20,24,28,32,36,40,44,48,56,64,72,80,96];
const colors = /(?:^|[\s,(])(?:#[\da-f]{3,4}\b|#[\da-f]{6}(?:[\da-f]{2})?\b|(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch|color)\(|(?:red|green|blue|white|black|gray|orange|yellow|purple|pink)\b)/i;
function spacing(node, value, warn) {
  const unit = /^(-?(?:\d*\.)?\d+)(px|rem)$/i.exec(value);
  if (!unit) return;
  const px = Math.abs(Number(unit[1]))*(unit[2].toLowerCase()==='rem'?16:1);
  if (scale.includes(px)) return;
  const near = scale.reduce((best,n)=>Math.abs(n-px)<Math.abs(best-px)?n:best);
  warn(node,'KUMO09','spacing','Jarak '+value+' di luar skala. Tinjau '+near+'px atau token jarak di DESIGN.md.');
}
function color(node,warn) {
  warn(node,'KUMO08','color','Warna langsung. Pilih token seperti var(--color-kumo-base), var(--text-color-kumo-default) atau var(--color-kumo-line).');
}
export function declaration(node,property,raw,warn) {
  const value = raw.replace(/\/\*[\s\S]*?\*\//g,' ').replace(/!important\s*$/i,'').trim();
  if (/^background(?:-image)?$/i.test(property) && /(?:linear|radial|conic)-gradient\(/i.test(value))
    warn(node,'STYLE04',null,'Tinjau gradien kustom. Utamakan permukaan Kumo untuk konten operasional.');
  if (/^(?:font-size|height|min-height)$/i.test(property)) {
    const size = /^(\d*\.?\d+)(px|rem|vh|svh|dvh)$/.exec(value);
    if (size && (property==='font-size' ? Number(size[1])*(size[2]==='rem'?16:1)>=48 :
        size[2].endsWith('vh') && Number(size[1])>=40 && Number(size[1])<100))
      warn(node,'STYLE05','composition','Tinjau ukuran judul atau blok besar. Pastikan informasi utama terlihat sebelum menggulir.');
  }
  if (/^(?:color|background(?:-color|-image)?|border(?:-[\w-]+)?|outline(?:-color)?|fill|stroke|box-shadow|text-shadow|--[\w-]+)$/i.test(property) && colors.test(value)) color(node,warn);
  if (/^(?:(?:padding|margin)(?:-[\w-]+)?|(?:column-|row-)?gap)$/i.test(property))
    for (const part of value.split(/\s+/)) spacing(node,part,warn);
}
export function utility(node,classes,warn) {
  for (const cls of classes.split(/\s+/)) {
    const name = cls.split(':').at(-1).replace(/^!?-?/,'');
    if (/^bg-(?:gradient-to-|linear-|radial(?:-|$)|conic(?:-|$))/.test(name))
      warn(node,'STYLE04',null,'Tinjau gradien utilitas. Gunakan token permukaan Kumo jika hanya hiasan.');
    if (/^text-(?:[5-9]|[1-9]\d+)xl$/.test(name))
      warn(node,'STYLE05','composition','Tinjau judul sangat besar pada halaman operasional.');
    const colorClass = /^(?:bg|text|fill|stroke|border|ring|outline|from|via|to)-(.*)$/.exec(name)?.[1];
    if (colorClass && (/^(?:(?:black|white)\b|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+)/.test(colorClass) ||
        (colorClass.startsWith('[') && colors.test(colorClass.slice(1))))) color(node,warn);
    const match = /^(?:[pm][xytblrse]?|gap(?:-[xy])?|space-[xy])-\[([^\]]+)\]/.exec(name);
    if (match) spacing(node,match[1],warn);
  }
}
