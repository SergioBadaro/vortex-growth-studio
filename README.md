# Vortex Growth Studio

Landing page de uma agência digital, criada com React 18, Vite, Tailwind CSS, Framer Motion e Lucide React. O site apresenta serviços, cases e planos, além de chamadas para solicitar um diagnóstico gratuito.

## Requisitos

- Node.js 18 ou superior
- npm

## Executar localmente

1. Clone o repositório e entre na pasta do projeto.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra no navegador o endereço informado pelo Vite, normalmente `http://localhost:5173`.

## Comandos

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Serve localmente a versão de produção |

## Estrutura principal

- `src/App.jsx`: composição das seções e botão flutuante do WhatsApp.
- `src/components/`: navegação, hero, serviços, portfólio, planos, FAQ, contato e rodapé.
- `src/index.css`: estilos globais e diretivas do Tailwind CSS.
- `tailwind.config.js`: cores da marca e caminhos dos arquivos processados pelo Tailwind.
- `index.html`: título, descrição e carregamento da fonte Inter.

## Personalização

- **WhatsApp:** atualize o número e a mensagem no link `wa.me` em `src/App.jsx`. Informe o número no formato internacional, somente com dígitos.
- **Identidade visual:** ajuste as cores `brand` em `tailwind.config.js`.
- **Conteúdo das seções:** edite os componentes correspondentes em `src/components/`, por exemplo `Portfolio.jsx`, `Pricing.jsx` e `Services.jsx`.
- **Dados de contato:** revise também os textos, campos e informações exibidos em `src/components/ContactSection.jsx`.

## Antes de publicar

O formulário em `ContactSection.jsx` é apenas demonstrativo: ao enviar, ele exibe uma confirmação no navegador, mas não transmite nem armazena os dados. Integre-o a um serviço ou backend antes de usá-lo para receber solicitações reais. Substitua também o número de WhatsApp de exemplo em `src/App.jsx`.
