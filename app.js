const express = require('express')
const app = express()
const bodyParser = require('body-parser')
const Produtos = require('./models/Produtos')

app.use(bodyParser.urlencoded({extended:false}))
app.use(bodyParser.json())

app.post('/cadastro', function(req,res){
    Produtos.create({
        nome: req.body.nome,
        preco: req.body.preco,
        descricao: req.body.descricao
    }).then(function(){
        res.send('Produto cadastrado com sucesso')
    }).catch(function(erro){
        res.send('Erro ao cadastrar produto: '+erro)
    })
})

app.get('/', function(req,res){
    Produtos.findAll().then(function(produtos){
        res.send(produtos)
    }).catch(function(erro){
        res.send('Erro ao buscar'+erro)
    })
})

app.get('/:nome', function(req,res){
    Produtos.findAll({where:{'nome':req.params.nome}}).then(function(produto){
        res.send(produto)
    }).catch(function(erro){
        res.send('Produto não existe'+erro)
    })
})

app.patch('/atualizar/:id', function(req,res){
    Produtos.update({
        nome: req.body.nome,
        preco: req.body.preco,
        descricao: req.body.descricao},
        {where:{'id':req.params.id}}
    ).then(function(){
        res.send('Atualizado')
    }).catch(function(erro){
        res.send('Erro ao atualizar'+erro)
    })
})

app.delete('/deletar/:id', function(req,res){
    Produtos.destroy({where:{'id':req.params.id}}
    ).then(function(){
        res.send('Produto deletado')
    }).catch(function(erro){
        res.send('Erro ao deletar'+erro)
    })
})

const PORT = process.env.PORT || 8081
app.listen(PORT,'0.0.0.0',function(){
    console.log('Servidor on')
})
