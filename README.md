# MyWallet

MyWallet é um projeto de controle financeiro pessoal, desenvolvido em Node.js com Express e MongoDB. Ele permite que usuários registrem entradas e saídas de dinheiro, visualizem o histórico de transações e gerenciem seu saldo.

Principais funcionalidades:
- Cadastro e login de usuários (com autenticação JWT)
- Registro de transações (entradas e saídas)
- Validação de dados com Joi
- Proteção de rotas com middleware de autenticação
- Armazenamento seguro das informações no MongoDB

O objetivo é ajudar o usuário a acompanhar suas finanças de forma simples e segura, acessível via API REST.

## Estrutura
- Node.js
- Express
- MongoDB
- Joi
- JWT

## Deploy
- Backend: [MyWallet no Render](https://mywallet-37sd.onrender.com/)
- Banco de dados: [link do cluster MongoDB Atlas]

## Como rodar
```bash
npm install
npm start
```
