const pagina = (numero) => `/folders/equipamentos-2026-junho/page-${String(numero).padStart(2, '0')}.png`;

const paginasPorMarca = {
  cannon: [6, 9, 8, 11, 14, 16, 15, 17, 12, 13, 4, 5, 10, 18, 19, 2],
  tanaka: [42, 47, 39, 38, 43, null, 46, 40, 41, 44, 48],
  huazheng: [49],
  cfr: [50],
  yateks: [52, 53],
  ckic: [54, 55],
  scion: [56, 57, 58],
  zahm: [59, 62, 61, 60],
  iludest: [68, 69, 70, 71, 72, 67],
  // roget: [75, 73, 74], // Roget oculta; preservar páginas para reativação futura.
  sineo: [],
  hanon: [null, 78, 79, 80, 81, null, 82, 83, 84, 87, 85, 86],
};

export function folderIndividual2026(marcaId, indice) {
  const numero = paginasPorMarca[marcaId]?.[indice];
  return numero ? pagina(numero) : null;
}

export { pagina };
