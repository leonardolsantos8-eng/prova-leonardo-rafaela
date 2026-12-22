import { Link, NavLink } from 'react-router-dom'
import './styles.css'

export default function Cabecalho() {
  return (
    <div className='site-header'>
      <header>
        <Link className='site-brand' to='/'>Gestão SENAI</Link>
        <nav>
          <NavLink to='/lista-usuarios'>Usuários</NavLink>
          <NavLink to='/cadastrar'>Cadastrar Usuários</NavLink>
          <NavLink to='/clientes'>Clientes</NavLink>
          <NavLink to='/cadastrar-clientes'>Cadastrar Clientes </NavLink>
          <NavLink to='/produtos'>Produtos </NavLink>
          <NavLink to='/cadastrar-produtos'>Cadastrar Produtos </NavLink>
          
        </nav>
      </header>
    </div>
  )
}