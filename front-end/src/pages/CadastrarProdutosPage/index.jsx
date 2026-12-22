import { useState } from 'react'
import './styles.css'
import api from '../../services/api'






export default function CadastrarProdutosPage(){
    const [nome, setNome] = useState('')
    const [quantidade, setQuantidade] = useState('')
    const [preco, setPreco] = useState('')
    const [lote, setLote] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState('')

    async function handleSubmit(event) {
        event.preventDefault()
        setMensagem('')
        setErro('')

        try{
            await api.post('/produtos', { nome, quantidade, preco, lote })
            setNome('')
            setQuantidade('')
            setPreco('')
            setLote('')
            setMensagem('Produto cadastrado com sucesso.')
        }catch(error){
            console.error('Erro ao cadastrar usuário:', error)
            setErro('Não foi possível cadastrar. Verifique se o servidor está em execução e tente novamente.')
  }
    }
    return(
        <section className='cadastro-page'>
      <div className='cadastro-heading'>
        <span className='cadastro-eyebrow'>SENAI · BAHIA</span>
        <h1>Cadastrar produto</h1>
        <p>Preencha os dados abaixo para adicionar um produto à lista.</p>
      </div>

      <form className='cadastro-form' onSubmit={handleSubmit}>
        <label htmlFor='nome'>Nome do produto</label>
        <input
          autoComplete='name'
          id='nome'
          onChange={event => setNome(event.target.value)}
          placeholder='Ex.: banana'
          required
          value={nome}
        />

        <label htmlFor='quantidade'>Quantidade</label>
        <input
          id='quantidade'
          onChange={event => setQuantidade(event.target.value)}
          placeholder='5'
          required
          type='quantidade'
          value={quantidade}
        />

        <label htmlFor='preco'>Preço</label>
        <input
          id='preco'
          onChange={event => setPreco(event.target.value)}
          placeholder='40.40'
          required
          type='preco'
          value={preco}
        />

        <label htmlFor='lote'>Telefone</label>
        <input
          id='lote'
          onChange={event => setLote(event.target.value)}
          placeholder='L-2654'
          required
          type='lote'
          value={lote}
        />

        <button type='submit'>Cadastrar produto</button>

        {mensagem && <p aria-live='polite' className='cadastro-feedback sucesso'>{mensagem}</p>}
        {erro && <p aria-live='assertive' className='cadastro-feedback erro'>{erro}</p>}
      </form>
    </section>




    )

}