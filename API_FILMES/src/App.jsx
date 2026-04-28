import { useState, useEffect } from 'react'
import Header from './components/Header/Header'
import FilmeCard from './components/FilmeCard/FilmeCard'
import Loading from './components/Loading/Loading'
import ErrorMessage from "./components/ErrorMensage/ErrorMessage";
import './App.css'

function App() {
  const [pesquisa, setPesquisa] = useState('')
  const [filmes, setFilmes] = useState([])
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(null)

  const buscarFilmes = async () => {
    if (!pesquisa) return
    
    setCarregando(true)
    setErro(null)
    
    try {
      const response = await fetch(`https://imdb.iamidiotareyoutoo.com/search?q=${pesquisa}`)
      const data = await response.json()
      
      if (data.ok && data.description) {
        setFilmes(data.description)
      } else {
        setFilmes([])
        setErro("Nenhum filme encontrado.")
      }
    } catch (e) {
      setErro("Erro ao buscar dados da API.")
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="App">
      <Header />
      
      <div className="search-container">
        <input 
          type="text" 
          value={pesquisa} 
          onChange={(e) => setPesquisa(e.target.value)}
          placeholder="Digite o nome do filme..."
        />
        <button onClick={buscarFilmes}>Buscar</button>
      </div>

      {carregando && <Loading />}
      {erro && <ErrorMessage message={erro} />}

      <main className="lista-filmes">
        {filmes.map((item) => (
          <FilmeCard key={item["#IMDB_ID"]} dados={item} />
        ))}
      </main>
    </div>
  )
}

export default App