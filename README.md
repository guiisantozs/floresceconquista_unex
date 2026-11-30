# Floresce Conquista Acadêmico

Trabalho desenvolvido pela dupla:

- Guilherme Santos Oliveira
- João Gustavo Marques

## De onde veio o projeto

O Floresce Conquista já vinha sendo desenvolvido por Guilherme Santos Oliveira como uma iniciativa de sustentabilidade e arborização urbana em Vitória da Conquista — BA. Para a atividade da faculdade, aproveitamos essa ideia e sua identidade visual para criar uma aplicação independente em Angular.

Escolhemos essa temática por permitir trabalhar um problema próximo da nossa cidade: planejar plantios e acompanhar o cuidado com a arborização. A versão acadêmica é um caderno de plantios, adaptado aos requisitos da atividade. Ela não substitui o projeto oficial.

- **Projeto oficial:** [Floresce Conquista](https://floresce-conquista.vercel.app).
- **Versão acadêmica:** executada localmente. A entrega será feita pelo código-fonte no GitHub, sem necessidade de hospedagem.
- **Repositório acadêmico:** [guiisantozs/floresceconquista_unex](https://github.com/guiisantozs/floresceconquista_unex).

Este texto está pronto para a dupla revisar e personalizar. O PDF da atividade e os comentários explicativos exigidos pelo professor devem ser escritos com nossas próprias palavras.

## O que a aplicação faz

- Cadastra plantios com espécie, localização, data e observação opcional.
- Mostra os registros em cards e permite filtrar, concluir e remover plantios.
- Oferece dez espécies para seleção.
- Apresenta os totais de registros, árvores plantadas, planos e espécies diferentes.
- Tem uma segunda tela com meta pessoal, barra de progresso e dica de sustentabilidade.
- Salva os registros e a meta no navegador, usando localStorage.

O caderno começa com três exemplos identificados, baseados em plantios reais do Floresce Conquista: jacarandá-mimoso e ipê-amarelo na Jurema, e ipê-roxo no Recreio. Eles entram nos indicadores da demonstração, podem ser removidos e não reaparecem ao recarregar. Não representam novos plantios ou contribuições pessoais de quem abre a aplicação.

As outras espécies ficam disponíveis para cadastro, sem criar plantios automaticamente. Ao concluir um plano, a aplicação registra o dia da conclusão. Plantios planejados não contam como árvores já plantadas, e não são feitas estimativas de absorção de carbono.

## Tecnologias

Angular 21, TypeScript, componentes standalone, Angular Router, FormsModule, signals, localStorage e CSS. O logo, as fontes Manrope e Plus Jakarta Sans e as ilustrações foram reaproveitados do projeto original. A relação dos recursos e suas licenças está nos [créditos](CREDITOS.md).

A aplicação funciona sem conta, backend, Supabase ou credenciais. Depois da instalação e do build, ela usa somente seus próprios arquivos e o armazenamento do navegador.

## Como executar

É necessário ter Node.js e npm. Use Node 20.19+, 22.12+ ou 24.x. A revisão foi feita com Node 24.15.0 e npm 11.12.1 no Windows.

Dentro da pasta do projeto:

```bash
npm install
ng serve
```

Abra `http://localhost:4200`.

Para usar `ng serve` diretamente, o Angular CLI precisa estar no PATH do terminal. O projeto já inclui o CLI local: se o comando `ng` não estiver disponível, use `npx ng serve` ou `npm start`, sem precisar instalar um CLI global. No PowerShell que bloqueia arquivos `.ps1`, use `npm.cmd` e `npx.cmd`.

Para gerar a versão final:

```bash
npx ng build
```

A saída fica em `dist/floresce-conquista-academico/browser/`. O comando `npm run build` faz a mesma compilação.

## Como conferir o funcionamento

```bash
npm run build
npm test
```

Os testes usam Playwright Core e exigem Chrome instalado. No Windows, o caminho padrão é `C:/Program Files/Google/Chrome/Application/chrome.exe`; se necessário, informe outro caminho pela variável `CHROME_PATH`. A suíte usa um perfil separado, testa também fechar e reabrir o navegador e salva os resultados e as capturas em `outputs/`, ignorado pelo Git.

Os dados ficam no mesmo navegador, perfil e endereço da aplicação. Limpar os dados do site apaga o caderno e uma nova abertura volta a incluir os exemplos. Não há sincronização entre dispositivos ou abas. Se o armazenamento estiver bloqueado, a aplicação avisa que as alterações ficarão apenas em memória.

## Organização e entrega

O código está em `src/app/`, separado em `components`, `pages`, `models` e `services`. Os recursos visuais ficam em `public/assets/`.

- [Auditoria dos requisitos e instruções para publicar o código no GitHub](AUDITORIA.md).
- [Testes executados e limitações](VALIDACAO.md).
- [Trechos para estudo da persistência e roteiro de screenshots](docs/ESTUDO-E-CAPTURAS.md).

A dupla ainda precisa revisar este texto, escrever seus comentários no código e produzir o PDF final. O código-fonte da edição independente `floresce-conquista-academico` está no repositório GitHub indicado acima, chamado `floresceconquista_unex`. Não é necessário publicar uma versão hospedada da aplicação.
