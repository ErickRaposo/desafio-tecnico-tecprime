# Desafio Técnico Tecprime – E-commerce (Full Stack)

Este repositório contém a solução para o desafio técnico de Desenvolvedor(a) Full Stack da Tecprime. O projeto consiste em um mini sistema de compras online, com listagem de produtos consumida de uma API externa (FakeStore API), carrinho de compras e checkout de pedidos.

## Tecnologias Utilizadas

**Back-end:**
* **Java com Spring Boot:** Framework para construção da API REST.
* **MySQL:** Banco de dados relacional.
* **Spring Data JPA & Migrations:** Mapeamento objeto-relacional e versionamento do banco.
* **Spring Security & JWT:** Autenticação e autorização.

**Front-end:**
* **React com TypeScript (Vite):** Interface tipada e componentizada.
* **Tailwind CSS:** Estilização utilitária.
* **Context API & LocalStorage:** Gerenciamento de estado do carrinho.

## Principais Decisões Técnicas e Arquitetura

1. **Integração com API Externa:** O endpoint `GET /products` consome a [FakeStore API](https://fakestoreapi.com). Os dados são normalizados para entregar ao front-end estritamente o payload exigido, simulando o campo `estoque`.
2. **Arquitetura do Back-end:** Código organizado no padrão MVC (Controllers, Services e Repositories), garantindo a separação de responsabilidades.
3. **Transações de Banco de Dados:** A criação de pedidos no `POST /orders` utiliza a anotação `@Transactional`. Isso garante a atomicidade da operação (salvar pedido e itens), prevenindo inconsistências em caso de falha.
4. **Autenticação vs. Requisitos:** O sistema possui autenticação JWT como diferencial. Contudo, para cumprir estritamente o escopo do desafio, os campos `nome` e `e-mail` continuam sendo salvos diretamente na tabela `orders`.

## Como Executar o Projeto Localmente

### Pré-requisitos
* Java (JDK 17 ou superior)
* Node.js (v18 ou superior)
* MySQL rodando localmente

### 1. Configurando e Rodando o Back-end (Spring Boot)
1. Navegue até a pasta do back-end.
2. Configure as seguintes variáveis de ambiente (via terminal ou IDE):
   ```bash
   DB_URL=jdbc:mysql://localhost:3306/nome_do_banco
   DB_USER=seu_usuario
   DB_PASSWORD=sua_senha
   JWT_SECRET=sua_chave_secreta
   # Opcionais:
   # JWT_EXPIRATION=86400000
   # JWT_REFRESH_EXPIRATION=604800000
   ```
3. Execute o projeto utilizando o Maven wrapper:
   ```bash
   ./mvnw spring-boot:run
   ```
   *(As migrations rodarão automaticamente ao subir a aplicação, criando as tabelas necessárias)*.

### 2. Configurando e Rodando o Front-end (React + Vite)
1. Navegue até a pasta do front-end.
2. Crie um arquivo `.env` na raiz e adicione a URL da sua API:
   ```env
   VITE_API_URL=http://localhost:8080
   ```
3. Instale as dependências e inicie o projeto:
   ```bash
   npm install
   npm run dev
   ```

## Melhorias Futuras (Com mais tempo)
Considerando o tempo limite de 4 horas, o foco foi uma entrega funcional e limpa. Se houvesse mais tempo, os próximos passos seriam:
* **Conteinerização (Docker):** Criar um `docker-compose.yml` para facilitar o setup do banco, back-end e front-end sem configurações manuais.
* **Testes Automatizados:** Implementar testes unitários e de integração para garantir maior confiabilidade.
* **Logs Estruturados:** Adicionar logs robustos para monitoramento da aplicação.
* **Refinamentos no Front-end:** Melhorar feedbacks visuais e adicionar paginação na listagem de produtos.