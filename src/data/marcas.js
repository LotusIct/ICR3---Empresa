import categorias from './marcas.json';

// Roget temporariamente fora do site. Os dados, fotos e catálogos foram
// preservados para uso futuro. Para reativar, retire 'roget' desta lista
// e descomente o logotipo em pages/home.js.
const marcasOcultas = ['roget'];

export default categorias
  .map((categoria) => ({
    ...categoria,
    marcas: categoria.marcas.filter((marca) => !marcasOcultas.includes(marca.id)),
  }))
  .filter((categoria) => categoria.marcas.length > 0);
