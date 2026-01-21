export const getTerrainHeight = (x: number, z: number) => {
  let y = Math.sin(x * 0.015) * Math.cos(z * 0.015) * 10;
  y += Math.sin(x * 0.04 + 1.5) * Math.cos(z * 0.04 + 1.5) * 3;
  y += Math.sin(x * 0.1) * Math.cos(z * 0.1) * 0.5;
  return y;
};
