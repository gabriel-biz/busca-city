import { useState } from 'react'
import { motion } from 'framer-motion'
import { SelectEstado } from './SelectEstado'
import { ListaCidades, type Cidade } from './ListaCidades'
import { getCidadesByUF } from '../data/cidades'

export interface BuscaCidadeProps {
  /**
   * Função chamada quando uma cidade é selecionada
   */
  onCidadeSelect?: (cidade: { nome: string; uf: string; IBGE: number }, nomeEstado: string) => void
  /**
   * Classes CSS customizadas
   */
  className?: string
  /**
   * Mostrar título do componente
   */
  showTitle?: boolean
  /**
   * Título personalizado
   */
  title?: string
}

export const BuscaCidade: React.FC<BuscaCidadeProps> = ({
  onCidadeSelect,
  className = '',
  showTitle = true,
  title = 'Buscar Cidade'
}) => {
  const [estadoSelecionado, setEstadoSelecionado] = useState('')
  const [nomeEstado, setNomeEstado] = useState('')
  const [cidadeSelecionada, setCidadeSelecionada] = useState<Cidade | undefined>()

  // Filtrar cidades pelo estado selecionado
  const cidadesDoEstado = estadoSelecionado 
    ? getCidadesByUF(estadoSelecionado).sort((a, b) => a.nome.localeCompare(b.nome))
    : []

  const handleEstadoChange = (uf: string, nome: string) => {
    setEstadoSelecionado(uf)
    setNomeEstado(nome)
    setCidadeSelecionada(undefined) // Reset cidade selecionada
  }

  const handleCidadeSelect = (cidade: Cidade) => {
    setCidadeSelecionada(cidade)
    onCidadeSelect?.(
      { 
        nome: cidade.nome, 
        uf: cidade.uf, 
        IBGE: cidade.IBGE 
      }, 
      nomeEstado
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`space-y-6 ${className}`}
    >
      {showTitle && (
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
          <p className="text-gray-600">Selecione um estado e depois uma cidade</p>
        </div>
      )}

      {/* Seletor de Estado */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Estado
        </label>
        <SelectEstado
          value={estadoSelecionado}
          onChange={handleEstadoChange}
          placeholder="Selecione um estado"
        />
      </div>

      {/* Lista de Cidades */}
      {estadoSelecionado && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
          className="space-y-2"
        >
          <label className="block text-sm font-medium text-gray-700">
            Cidades
          </label>
          <ListaCidades
            cidades={cidadesDoEstado}
            estadoNome={nomeEstado}
            onCidadeSelect={handleCidadeSelect}
            cidadeSelecionada={cidadeSelecionada}
            showSearch={true}
            searchPlaceholder={`Buscar cidade em ${nomeEstado}...`}
          />
        </motion.div>
      )}

      {/* Informações da seleção */}
      {cidadeSelecionada && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-4"
        >
          <h4 className="font-medium text-blue-900 mb-2">Cidade Selecionada</h4>
          <div className="space-y-1 text-sm text-blue-800">
            <p><span className="font-medium">Cidade:</span> {cidadeSelecionada.nome}</p>
            <p><span className="font-medium">Estado:</span> {nomeEstado} ({cidadeSelecionada.uf})</p>
            <p><span className="font-medium">Código IBGE:</span> {cidadeSelecionada.IBGE}</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}