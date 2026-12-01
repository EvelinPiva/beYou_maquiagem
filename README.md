# BE YOU Maquiagem

E-commerce de maquiagem com catálogo dinâmico, API REST, banco MySQL, checkout, conta de cliente e painel administrativo.

## Requisitos

- Node.js 18 ou superior e npm.
- MySQL em execução.
- Navegador moderno.

## Rodar localmente

### 1. Configurar o banco

Na raiz do projeto, copie o exemplo de configuração:

```powershell
Copy-Item backend/.env.example backend/.env
```

Edite `backend/.env` se as credenciais locais do MySQL forem diferentes. O padrão de desenvolvimento do projeto é usuário `root`, senha `senai`, banco `db_ecommerce` e porta `3306`. Troque a senha padrão e configure um `JWT_SECRET` aleatório para qualquer ambiente compartilhado ou publicado.

### 2. Instalar dependências

```powershell
npm --prefix backend install
```

### 3. Criar tabelas e carregar o catálogo inicial

```powershell
npm run setup
```

O setup cria o banco se necessário, sincroniza as tabelas e carrega 5 categorias e os produtos iniciais. O seed preserva produtos já cadastrados.

### 4. Iniciar o servidor

```powershell
npm start
```

A loja abre em <http://localhost:3000/>. A API fica em <http://localhost:3000/api> e o status em <http://localhost:3000/api/saude>. Mantenha o MySQL e o servidor ligados durante o uso. Para encerrar, pressione `Ctrl+C`.

Se a porta 3000 já estiver ocupada, encerre o processo que a está usando ou altere `PORT` em `backend/.env`.

## Criar administrador

Na raiz do projeto, execute:

```powershell
npm run admin
```

Informe e-mail e CPF válidos quando solicitado. A senha gerada fica em `backend/acesso-local.txt`, arquivo local ignorado pelo Git.

## Configurar API em produção

A loja e o painel usam `frontend/api-config.js`. Em desenvolvimento, o arquivo aponta para `http://localhost:3000/api`. Quando o frontend estiver hospedado em domínio separado, configure `window.BEYOUT_API_BASE` com a URL HTTPS da API no Railway, por exemplo `https://seu-backend.up.railway.app/api`. Configure também `FRONTEND_URL` no backend para permitir a origem do site.

## Verificações

```powershell
npm test
```

O teste verifica o endpoint público de saúde, o bloqueio de uma rota privada sem token e o acesso aos arquivos da loja. A API do catálogo requer banco preparado pelo `npm run setup`.

## Estrutura

- `backend/`: Express, Sequelize, MySQL, rotas, validações e seed.
- `frontend/`: loja, checkout, conta do cliente e painel.
- `img/` e `img_*`: imagens usadas pela loja.
- `documentacao/`: requisitos do projeto.
- `diagramas_UML/`: diagramas UML em PNG (para visualizar ou entregar) e SVG (arquivos editáveis).
  - `diagrama_classes.png` / `.svg`: classes, atributos, operações e multiplicidades.
  - `diagrama_casos_de_uso.png` / `.svg`: atores e funcionalidades dentro do limite do sistema.
