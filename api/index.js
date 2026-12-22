// IMPORTAÇÕES.
const express = require('express')
const cors = require('cors')
const { Sequelize, DataTypes } = require('sequelize')

// CONFIGURAÇÕES DE ACESSO AO BANCO DE DADOS.
const sequelize = new Sequelize('db_projeto', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
})

// CARACTERÍSTICAS DA TABELA NO BANCO DE DADOS.
const Usuarios = sequelize.define('Usuarios', {
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    telefone: { type: DataTypes.STRING, allowNull: false }
})

const Clientes = sequelize.define('Clientes', {
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    cpf: { type: DataTypes.STRING, allowNull: false },
    endereco: { type: DataTypes.STRING, allowNull: false }
})

const Produtos = sequelize.define('Produtos', {
    nome: { type: DataTypes.STRING, allowNull: false },
    quantidade: { type: DataTypes.INTEGER, allowNull: false },
    preco: { type: DataTypes.DOUBLE, allowNull: false },
    lote: { type: DataTypes.STRING, allowNull: false }
})


// CONFIGURAÇÕES PARA RODAR A API.
const api = express()
api.use(cors())
api.use(express.json())
const port = 5000

// CADASTRAR UM NOVO USUÁRIO.
api.post('/usuarios', async (req, res) => {
    try {
        const { nome, email, telefone } = req.body
        await Usuarios.create({ nome, email, telefone })
        res.status(201).json({ mensagem: 'Usuário cadastrado com sucessso!' })
    } catch (erro) {
        res.status(400).json({ mensagem: 'Erro ao cadastrar usuário.' })
    }
})

api.post('/clientes', async (req, res) => {
    try {
        const { nome, email, cpf, endereco } = req.body
        await Clientes.create({ nome, email, cpf, endereco })
        res.status(201).json({ mensagem: 'Cliente cadastrado com sucessso!' })
    } catch (erro) {
        res.status(400).json({ mensagem: 'Erro ao cadastrar cliente.' })
    }
})

api.post('/produtos', async (req, res) => {
    try {
        const { nome, quantidade, preco, lote } = req.body
        await Produtos.create({ nome, quantidade, preco, lote  })
        res.status(201).json({ mensagem: 'Produto cadastrado com sucessso!' })
    } catch (erro) {
        res.status(400).json({ mensagem: 'Erro ao cadastrar produto.' })
    }
})



// CONSULTAR TODOS OS USUÁRIOS NO BANCO DE DADOS.
api.get('/usuarios', async (req, res) => {
    try {
        const todosOsUsuarios = await Usuarios.findAll()
        res.json(todosOsUsuarios)
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao buscar usuarios.' })
    }
})

api.get('/clientes', async (req, res) => {
    try {
        const todosOsClientes = await Clientes.findAll()
        res.json(todosOsClientes)
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao buscar cliente.' })
    }
})

api.get('/produtos', async (req, res) => {
    try {
        const todosOsProdutos = await Produtos.findAll()
        res.json(todosOsProdutos)
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao buscar produtos.' })
    }
})

// INICIARNDO O SERVIDOR E CONECTANDO AO BANCO DE DADOS.
sequelize.sync().then(() => {
    api.listen(port, () => {
        console.log(`Servidor rodando em http://localhost:${port}`)
        console.log('Banco de dados conectado!')
    })
}).catch((erro) => {
    console.log('Erro ao conectar ao banco de dados...')
    console.log('Encontre o erro: abaixo: \n', erro)
})
