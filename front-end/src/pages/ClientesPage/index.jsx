import { useEffect, useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function ClientesPage() {
  const [clientes, setClientes] = useState([])

useEffect(() => {
    async function fetchClientes() {
      try {
        const response = await api.get('/clientes')
        setClientes(response.data)
      } catch (error) {
        console.error('Erro ao buscar clientes:', error)
      }
    }

    fetchClientes()
  }, [])

  return (
    <div className='clientes-page'>
      <div className='usuarios-heading'>
        <div>

          <h1>Clientes</h1>

          <p>Consulte os usuários cadastrados no sistema.</p>
        </div>

        <span className='clientes-count'>{clientes.length} {clientes.length === 1 ? 'cliente' : 'clientes'}</span>
      </div>
      <ul className='clientes-list'>
          {clientes.map(cliente => (

            <li className='cliente-card' key={cliente.email}>
              <span className='cliente-avatar' aria-hidden='true'>
                {cliente.nome?.charAt(0).toUpperCase()}
              </span>

              <div className='cliente-info'>
                <strong>{cliente.nome}</strong>
                <a href={`mailto:${cliente.email}`}>{cliente.email}</a>
              </div>

              <a className='cliente-CPF' href={`string:${cliente.CPF?.replace(/[^\d+]/g, '')}`}>
                {cliente.CPF}
              </a>

              <a className='cliente-telefone' href={`tel:${cliente.telefone?.replace(/[^\d+]/g, '')}`}>
                {cliente.telefone}
              </a>

              <a className='cliente-endereco' href={`String:${cliente.endereco?.replace(/[^\d+]/g, '')}`}>
                {cliente.endereco}
              </a>
            </li>
          ))}
      </ul>
    </div>
  )
}