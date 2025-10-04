import { BuscaCidade } from "./index"

function App() {
 
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-2">Busca de Cidades Brasileiras</h1>
          <p className="text-blue-100">Selecione um estado e encontre qualquer cidade do Brasil</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <BuscaCidade
            
            title="Encontre sua cidade"
          />
        </div>

        <div className="max-w-2xl mx-auto mt-8 text-center text-gray-600">
          <p className="text-sm">
            Dados baseados no arquivo oficial listadecidades.json com{" "}
            <strong>2.181 municípios</strong> de todos os <strong>27 estados</strong> do Brasil.
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
