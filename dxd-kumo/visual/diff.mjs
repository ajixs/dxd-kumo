// Decode in a separate blank tab, isolated from the page being checked.
export async function comparePng([before, after, tolerance]) {
  const images = await Promise.all([before, after].map(async encoded => {
    const img = new Image();
    img.src = 'data:image/png;base64,' + encoded;
    await img.decode();
    return img;
  }));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(...images.map(i => i.width));
  canvas.height = Math.max(...images.map(i => i.height));
  const {width, height} = canvas;
  const ctx = canvas.getContext('2d', {willReadFrequently:true});
  const [old, next] = images.map(img => {
    ctx.clearRect(0,0,width,height);
    ctx.drawImage(img,0,0);
    return ctx.getImageData(0,0,width,height).data;
  });
  const output = ctx.createImageData(width,height);
  let count = 0;
  for (let i = 0; i < old.length; i+=4) {
    const changed = Math.max(Math.abs(old[i]-next[i]), Math.abs(old[i+1]-next[i+1]),
      Math.abs(old[i+2]-next[i+2]), Math.abs(old[i+3]-next[i+3])) > tolerance;
    if (changed) count++;
    const gray = Math.round(172 + (next[i]+next[i+1]+next[i+2])/10);
    output.data[i] = changed ? 223 : gray;
    output.data[i+1] = changed ? 0 : gray;
    output.data[i+2] = changed ? 74 : gray;
    output.data[i+3] = 255;
  }
  ctx.putImageData(output,0,0);
  return {count, ratio:count/(width*height),
    resized:images[0].width !== images[1].width || images[0].height !== images[1].height,
    diff:count ? canvas.toDataURL().split(',')[1] : null};
}
