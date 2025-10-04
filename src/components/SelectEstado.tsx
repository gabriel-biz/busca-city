import { motion } from 'framer-motion'
import { useState } from 'react'
import { estadosBrasil } from '../data/cidades'

export interface SelectEstadoProps {
  /**
   * Estado selecionado (sigla do estado)
   */
  value?: string
  /**
   * Função chamada quando um estado é selecionado
   */
  onChange: (uf: string, nomeEstado: string) => void
  /**
   * Placeholder do select
   */
  placeholder?: string
  /**
   * Classes CSS customizadas
   */
  className?: string
  /**
   * Estado desabilitado
   */
  disabled?: boolean
}

const estados = estadosBrasil.sort((a, b) => a.nome.localeCompare(b.nome))

export const SelectEstado: React.FC<SelectEstadoProps> = ({
  value = '',
  onChange,
  placeholder = 'Selecione um estado',
  className = '',
  disabled = false,  
}) => {
  const [isOpen, setIsOpen] = useState(false)
  
  const selectedEstado = estados.find(estado => estado.sigla === value)
  
  const handleSelect = (estado: typeof estados[0]) => {
    onChange(estado.sigla, estado.nome)
    setIsOpen(false)
  }

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation()
    onChange('', '')
    setIsOpen(false)
  }

  return (
    <div className={`relative ${className}`}>
      <motion.button
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`
          w-full px-4 py-3 text-left bg-white border border-gray-300 rounded-lg shadow-sm
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'hover:border-gray-400 cursor-pointer'}
          transition-colors duration-200
        `}
        disabled={disabled}
      >
        <div className="flex items-center justify-between">
          <span className={selectedEstado ? 'text-gray-900' : 'text-gray-500'}>
            {selectedEstado ? `${selectedEstado.nome} (${selectedEstado.sigla})` : placeholder}
          </span>
          <div className="flex items-center gap-2">
            {selectedEstado && !disabled && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleClear}
                className="p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                title="Limpar seleção"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
            )}
            <motion.svg
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </motion.svg>
          </div>
        </div>
      </motion.button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto"
          >
            {estados.map((estado) => (
              <motion.button
                key={estado.sigla}
                whileHover={{ backgroundColor: '#f3f4f6' }}
                onClick={() => handleSelect(estado)}
                className={`
                  w-full px-4 py-3 text-left hover:bg-gray-100 transition-colors duration-150
                  ${value === estado.sigla ? 'bg-blue-50 text-blue-600' : 'text-gray-900'}
                  first:rounded-t-lg last:rounded-b-lg
                `}
              >
                <div className="flex items-center justify-between">
                  <span>{estado.nome}</span>
                  <span className="text-xs text-gray-500">{estado.sigla}</span>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </>
      )}
    </div>
  )
}