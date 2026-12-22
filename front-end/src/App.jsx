import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Cabecalho from './components/Cabecalho'
import Rodape from './components/Rodape'
import HomePage from './pages/HomePage'
import UsuariosPage from './pages/UsuariosPage'
import CadastrarPage from './pages/CadastrarPage'
import ClientesPage from './pages/ClientesPage'
import CadastrarClientePage from './pages/CadastrarClientePage'
import ProdutosPage from './pages/ProdutosPage'
import CadastrarProdutosPage from './pages/CadastrarProdutosPage'

function App() {
  return (
    <>
      <BrowserRouter>
        <Cabecalho />
        <main>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/lista-usuarios' element={<UsuariosPage />} />
            <Route path='/cadastrar' element={<CadastrarPage />} />
            <Route path='/clientes' element={<ClientesPage />} />
            <Route path='/cadastrar-clientes' element={<CadastrarClientePage />} />
            <Route path='/produtos' element={<ProdutosPage />} />
            <Route path='/cadastrar-produtos' element={<CadastrarProdutosPage />} />
            
          </Routes>
        </main>
        <Rodape />
      </BrowserRouter>
    </>
  )
}

export default App
