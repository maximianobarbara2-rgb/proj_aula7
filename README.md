# Projeto Aula 7 - NestJS + MongoDB

Projeto desenvolvido utilizando NestJS e MongoDB para cadastro e análise de práticas sustentáveis.

## Funcionalidades

- Cadastro de práticas sustentáveis
- Listagem do histórico de práticas
- Geração de estatísticas

## Tecnologias utilizadas

- NestJS
- MongoDB
- Mongoose
- Postman
- TypeScript

## Rotas da API

### Cadastrar prática

POST /pratica

Exemplo:

```json
{
  "nomeUsuario": "Barbara",
  "tipo": "Uso de bicicleta",
  "data": "2026-05-14",
  "descricao": "Fui trabalhar de bicicleta"
}
```

## Como executar o projeto

1. Instalar dependências

npm install

2. Iniciar o projeto

npm run start:dev

3. Acessar API

http://localhost:3000

### Listar histórico

GET /historico

### Gerar estatísticas

GET /estatisticas

## Testes realizados

Os testes das rotas foram realizados utilizando o Postman.
