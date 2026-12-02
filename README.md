<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logos/rede-moinho-horizontal-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/logos/rede-moinho-horizontal-light.svg" />
    <img src="assets/logos/rede-moinho-horizontal-light.svg" alt="Rede Moinho" width="260" />
  </picture>
</p>

# Rede Moinho

**Processos que giram sozinhos.**

Site institucional da Rede Moinho, estúdio técnico de engenharia de software sob medida, engenharia de dados, automação de processos e observabilidade em produção para PMEs, sediado em Cataguases, MG.

## Stack & Direção Visual

- **Marcação & Scripts:** HTML5 semântico (`index.html`) e JavaScript vanilla (`app.js`, `data/projects.js`), sem bundler ou etapa de build.
- **Estilos & Tokens:** CSS com design tokens (`styles/tokens.css`, `styles/main.css`), tema claro (`#FAF9F6`) e escuro (`#121215`) com persistência via `localStorage`.
- **Deploy estático:** configurado com `cleanUrls` e regras de cache em `vercel.json`.

## Estrutura

```text
.
├── index.html
├── app.js
├── vercel.json
├── styles/
│   ├── tokens.css
│   └── main.css
├── data/
│   └── projects.js
└── assets/
    ├── logos/
    └── media/
```

## Execução local

Na raiz do repositório:

```bash
python3 -m http.server 8000
```

Ou via Node.js:

```bash
npx serve .
```

## Contato

- E-mail: [italoaurelio0@gmail.com](mailto:italoaurelio0@gmail.com)
- WhatsApp: [(32) 99882-5125](https://wa.me/5532998825125)
- LinkedIn: [/in/italoaurelio](https://www.linkedin.com/in/italoaurelio/)
- GitHub: [@italoaurelio](https://github.com/italoaurelio)
