import './styles.css'
import api from '../../services/api'
import { useState } from 'react'
import { useEffect } from 'react'



export default function ProdutosPage(){
    const [produtos, setProdutos] = useState([])

    useEffect(() =>{
        async function fetchProdutos() {
            try{
                const response = await api.get('/produtos')
                setProdutos(response.data)
            } catch(error){
                console.error('Erro ao buscar protudo:', error)
            }
            
        }
        fetchProdutos()
    }, [])
    return (
    <div className='usuarios-page'>
      <div className='usuarios-heading'>
        <div>
          <span className='usuarios-eyebrow'>SENAI · BAHIA</span>
          <h1>Produtos</h1>
          <p>Consulte os produtos cadastrados no sistema.</p>
        </div>
        <span className='usuarios-count'>{produtos.length} {produtos.length === 1 ? 'produto' : 'produto'}</span>
      </div>
<ul className='usuarios-list'>
          {produtos.map(produto => (
            <li className='usuario-card' key={produto.email}>
              <span className='usuario-avatar' aria-hidden='true'>
                {produto.nome?.charAt(0).toUpperCase()}
              </span>
              <div className='usuario-info'>
                <strong>{produto.nome}</strong>
                <a href={`mailto:${produto.preco}`}>{produto.preco}</a>
                <a href={`mailto:${produto.quantidade}`}>{produto.quantidade}</a>
                <a href={`mailto:${produto.lote}`}>{produto.lote} </a>

              </div>

               <a href={`tel:${produto.lote?.replace(/[^\d+]/g, '')}`}>
                {produto.lote}
              </a>
             

                

        

              
            </li>
            
          ))}
      </ul>
    </div>
  )

}