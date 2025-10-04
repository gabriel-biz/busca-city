import { motion } from 'framer-motion'
import { useState, useMemo } from 'react'

export interface Cidade {
  IBGE: number
  nome: string
  uf: string
}

export interface ListaCidadesProps {
  /**
   * Lista de cidades para exibir
   */
  cidades: Cidade[]
  /**
   * Estado selecionado (para mostrar no título)
   */
  estadoNome?: string
  /**
   * Função chamada quando uma cidade é selecionada
   */
  onCidadeSelect?: (cidade: Cidade) => void
  /**
   * Cidade selecionada
   */
  cidadeSelecionada?: Cidade
  /**
   * Classes CSS customizadas
   */
  className?: string
  /**
   * Mostrar campo de busca
   */
  showSearch?: boolean
  /**
   * Placeholder do campo de busca
   */
  searchPlaceholder?: string
}

export const ListaCidades: React.FC<ListaCidadesProps> = ({
  cidades = [],
  estadoNome,
  onCidadeSelect,
  cidadeSelecionada,
  className = '',
  showSearch = true,
  searchPlaceholder = 'Buscar cidade...'
}) => {
  const [searchTerm, setSearchTerm] = useState('')

  // Filtrar cidades baseado no termo de busca
  const cidadesFiltradas = useMemo(() => {
    if (!searchTerm.trim()) return cidades
    
    return cidades.filter(cidade =>
      cidade.nome.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [cidades, searchTerm])

  const handleCidadeClick = (cidade: Cidade) => {
    onCidadeSelect?.(cidade)
  }

  if (cidades.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center ${className}`}
      >
        <div className="text-gray-500">
          <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <p>Selecione um estado para ver as cidades</p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}
    >
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          {estadoNome ? `Cidades de ${estadoNome}` : 'Cidades'}
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          {cidadesFiltradas.length} cidade{cidadesFiltradas.length !== 1 ? 's' : ''} encontrada{cidadesFiltradas.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Campo de busca */}
      {showSearch && (
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              placeholder={searchPlaceholder}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <svg className="h-5 w-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Lista de cidades */}
      <div className="max-h-96 overflow-y-auto">
        {cidadesFiltradas.length === 0 ? (
          <div className="px-6 py-8 text-center text-gray-500">
            <svg className="w-8 h-8 mx-auto mb-2 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29.82-5.877 2.173M3 92.291A7.962 7.962 0 003 9a8.001 8.001 0 0115.547 2.661M14.5 6.5L17 4" />
            </svg>
            <p>Nenhuma cidade encontrada com "{searchTerm}"</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {cidadesFiltradas.map((cidade, index) => (
              <motion.button
                key={`${cidade.IBGE}-${index}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ backgroundColor: '#f9fafb' }}
                onClick={() => handleCidadeClick(cidade)}
                className={`
                  w-full px-6 py-3 text-left hover:bg-gray-50 transition-colors duration-150
                  ${cidadeSelecionada?.IBGE === cidade.IBGE ? 'bg-blue-50 border-r-2 border-blue-500' : ''}
                `}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-medium ${cidadeSelecionada?.IBGE === cidade.IBGE ? 'text-blue-600' : 'text-gray-900'}`}>
                    {cidade.nome}
                  </span>
                  <span className="text-xs text-gray-500">
                    IBGE: {cidade.IBGE}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}