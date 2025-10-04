// Exportação dos componentes de busca de cidades
export { SelectEstado } from './components/SelectEstado.tsx'
export { ListaCidades } from './components/ListaCidades.tsx'
export { BuscaCidade } from './components/BuscaCidade.tsx'

// Exportação de tipos dos componentes
export type { SelectEstadoProps } from './components/SelectEstado.tsx'
export type { ListaCidadesProps } from './components/ListaCidades.tsx'
export type { BuscaCidadeProps } from './components/BuscaCidade.tsx'

// Exportação de dados (baseados no listadecidades.json fornecido)
export { cidadesBrasil, estadosBrasil, getCidadesByUF, getEstados, buscarCidades } from './data/cidades.ts'
export type { Cidade, Estado, CidadeCompleta } from './data/cidades.ts'