# DataFlow Nexus

Apresentação de uma plataforma de dados com demonstração de painéis e planos.

## Como explorar

Compare as opções da página inicial e visite `/demo` para explorar as telas de gestão de dados.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/pages/DemoPage.tsx`](src/pages/DemoPage.tsx)
- [Dependências e comandos](package.json)

Use os dados de exemplo para avaliar a navegação. Revise a prévia em DemoPreviewSection ao alterar a tela de demonstração.

## Validação e publicação

Use `npm test` para rodar a suíte local. Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
