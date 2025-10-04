// Interfaces baseadas no arquivo listadecidades.json fornecido

export interface CidadeCompleta {
  IBGE: number
  Municipio: string
  UF: string
  "Modelo(Provedor)": string
  "Possui Ambiente de testes": string
  "Exige Certificado Digital": string
  "Existe busca de Notas Tomadas": string
}

export interface Estado {
  sigla: string
  nome: string
}

export interface Cidade {
  IBGE: number
  nome: string
  uf: string
}

export const estadosBrasil: Estado[] = [
  { sigla: "AC", nome: "Acre" },
  { sigla: "AL", nome: "Alagoas" },
  { sigla: "AP", nome: "Amapá" },
  { sigla: "AM", nome: "Amazonas" },
  { sigla: "BA", nome: "Bahia" },
  { sigla: "CE", nome: "Ceará" },
  { sigla: "DF", nome: "Distrito Federal" },
  { sigla: "ES", nome: "Espírito Santo" },
  { sigla: "GO", nome: "Goiás" },
  { sigla: "MA", nome: "Maranhão" },
  { sigla: "MT", nome: "Mato Grosso" },
  { sigla: "MS", nome: "Mato Grosso do Sul" },
  { sigla: "MG", nome: "Minas Gerais" },
  { sigla: "PA", nome: "Pará" },
  { sigla: "PB", nome: "Paraíba" },
  { sigla: "PR", nome: "Paraná" },
  { sigla: "PE", nome: "Pernambuco" },
  { sigla: "PI", nome: "Piauí" },
  { sigla: "RJ", nome: "Rio de Janeiro" },
  { sigla: "RN", nome: "Rio Grande do Norte" },
  { sigla: "RS", nome: "Rio Grande do Sul" },
  { sigla: "RO", nome: "Rondônia" },
  { sigla: "RR", nome: "Roraima" },
  { sigla: "SC", nome: "Santa Catarina" },
  { sigla: "SP", nome: "São Paulo" },
  { sigla: "SE", nome: "Sergipe" },
  { sigla: "TO", nome: "Tocantins" }
]

import cidadesData from '../../listadecidades.json'

export const cidadesBrasil: Cidade[] = (cidadesData as CidadeCompleta[]).map((cidade: CidadeCompleta) => ({
  IBGE: cidade.IBGE,
  nome: cidade.Municipio,
  uf: cidade.UF
}))

export const getCidadesByUF = (uf: string): Cidade[] => {
  return cidadesBrasil.filter(cidade => cidade.uf === uf)
}

export const getEstados = (): Estado[] => {
  return estadosBrasil
}

export const buscarCidades = (termo: string, uf?: string): Cidade[] => {
  let cidades = cidadesBrasil

  if (uf) {
    cidades = cidades.filter(cidade => cidade.uf === uf)
  }

  if (!termo) return cidades

  return cidades.filter(cidade =>
    cidade.nome.toLowerCase().includes(termo.toLowerCase())
  )
}