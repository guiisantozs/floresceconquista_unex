# Auditoria técnica para entrega

Revisão do Floresce Conquista Acadêmico. Este arquivo reúne evidências técnicas e instruções de publicação; não é o PDF acadêmico final da dupla.

Integrantes: **Guilherme Santos Oliveira** e **João Gustavo Marques**.

## Os 25 itens solicitados

| Nº | Pergunta | Classificação | Evidência concreta |
| --- | --- | --- | --- |
| 1 | A aplicação foi realmente desenvolvida em Angular? | Atendido | `package.json` declara Angular 21, CLI e compilador. [src/main.ts](src/main.ts) executa `bootstrapApplication`; `angular.json` usa o builder `@angular/build:application`. |
| 2 | A lista principal utiliza `@for`? | Atendido | [plantios-page.component.html, linha 111](src/app/pages/plantios/plantios-page.component.html#L111): `@for (plantio of registrosFiltrados(); track plantio.id)`, com `@empty`. |
| 3 | É possível adicionar registros? | Atendido | O `(ngSubmit)` do formulário chama `adicionar(plantioForm)`. A [página, linha 71](src/app/pages/plantios/plantios-page.component.ts#L71), valida e chama `PlantioService.adicionar`, que cria um ID, inclui na lista e salva. O teste cadastra planejados e realizados. |
| 4 | É possível concluir registros? | Atendido | O botão “Concluir hoje” emite `concluir` no card. A página recebe o ID e chama [PlantioService.concluir, linha 69](src/app/services/plantio.service.ts#L69), que muda a situação e registra `dataConclusao`. |
| 5 | É possível remover registros? | Atendido | O card emite `remover`; a página chama [PlantioService.remover, linha 80](src/app/services/plantio.service.ts#L80), que filtra o ID e persiste a lista. Testado também após reload. |
| 6 | O formulário utiliza `[(ngModel)]`? | Atendido | [plantios-page.component.html, linha 189](src/app/pages/plantios/plantios-page.component.html#L189): ligação com `novo.especieId`, além dos campos de local, data, situação e observação. A página importa `FormsModule`. |
| 7 | Existe componente próprio reutilizável? | Atendido | [PlantioCardComponent](src/app/components/plantio-card/plantio-card.component.ts) é standalone, tem template próprio e é instanciado para cada registro pelo `@for` da página pai. |
| 8 | O componente utiliza `input()`? | Atendido | [plantio-card.component.ts, linha 14](src/app/components/plantio-card/plantio-card.component.ts#L14): `plantio = input.required<Plantio>()`. |
| 9 | O componente utiliza `output()`? | Atendido | [plantio-card.component.ts, linhas 15 e 16](src/app/components/plantio-card/plantio-card.component.ts#L15): `concluir = output<string>()` e `remover = output<string>()`. O template emite o ID e o pai escuta os eventos. Não usa os decorators antigos. |
| 10 | Existe service responsável pela lista? | Atendido | [PlantioService](src/app/services/plantio.service.ts) tem `providedIn: "root"`, mantém `registros` em um signal e expõe `plantios` somente para leitura. As duas páginas usam essa instância compartilhada. |
| 11 | O service cuida da persistência? | Atendido | [salvarDados, linha 94](src/app/services/plantio.service.ts#L94), e [carregarDados, linha 111](src/app/services/plantio.service.ts#L111), concentram escrita, leitura, serialização e tratamento de falhas do localStorage. |
| 12 | Os dados permanecem após recarregar? | Atendido | `tests/browser.mjs` cadastra registros, chama `page.reload()` e confere totais, situações e meta. A leitura acontece no construtor do service. |
| 13 | Os dados permanecem ao reabrir o navegador? | Atendido | A suíte usa um perfil persistente isolado, fecha o contexto, relança o Chrome com o mesmo perfil e confere os registros e a meta. Não depende de dados do navegador pessoal. |
| 14 | Existe segunda tela funcional? | Atendido | [ImpactoPageComponent](src/app/pages/impacto/impacto-page.component.ts) e seu template apresentam totais, espécies realizadas, percentual concluído, meta, progresso e dica. A rota `/impacto` é acessível diretamente. |
| 15 | O roteamento utiliza `provideRouter`? | Atendido | [app.config.ts, linha 11](src/app/app.config.ts#L11): `provideRouter(routes, withInMemoryScrolling(...))`. As rotas são declaradas em `app.routes.ts`. |
| 16 | A navegação utiliza `routerLink`? | Atendido | [app.component.ts](src/app/app.component.ts) importa `RouterLink`, usa `routerLink="/plantios"` e `routerLink="/impacto"` e renderiza o conteúdo com `RouterOutlet`. As páginas também têm links entre si. |
| 17 | Há diferencial criativo de sustentabilidade? | Atendido | Meta de arborização editável, barra de progresso e dica de cuidado na tela de impacto. [PlantioService.progresso, linha 43](src/app/services/plantio.service.ts#L43), calcula a relação entre realizados e meta, limitada a 100%. |
| 18 | Os indicadores vêm dos dados da aplicação? | Atendido | Os `computed` do service derivam os totais da lista persistida, com `filter` e `Set` para situações e espécies. Os três exemplos reais são identificados e entram nessa mesma lista; as outras sete opções de espécies não criam plantios. Não há estimativas científicas inventadas. |
| 19 | Funciona sem Supabase ou serviços externos? | Atendido | Não há SDK, URL, cliente ou configuração de backend nos fontes de execução. Assets e fontes são locais; a suíte verifica zero requisições externas durante o uso. A instalação inicial das dependências exige acesso ao registro npm. |
| 20 | Funciona com `npm install` e `ng serve`? | Atendido | `package.json` inclui o CLI local e `angular.json` define `serve`. O terminal precisa localizar o CLI para o comando direto `ng serve`; `npx ng serve` e `npm start` usam a cópia local sem instalar globalmente. A instalação e a inicialização são verificadas na cópia limpa. |
| 21 | `ng build` funciona sem erros? | Atendido | `angular.json` define o build de produção e o caminho de saída. `npm run build` executa `ng build`; a compilação e o orçamento do bundle são verificados na cópia limpa. |
| 22 | Há credenciais ou informações privadas no código? | Atendido | A busca nos arquivos candidatos ao Git não encontrou tokens, chaves privadas, JWTs, arquivos `.env`, configurações de conta ou caminhos pessoais. Os nomes da dupla foram incluídos por solicitação expressa; os exemplos usam somente dados públicos e não importam contas ou IDs pessoais. A conclusão se limita aos padrões e arquivos examinados. |
| 23 | Está preparado para repositório GitHub independente? | Atendido | Repositório próprio `floresce-conquista-academico`, branch `main`, com commit inicial usando a identidade Git já configurada, sem histórico importado ou coautorias inventadas. `.gitignore` exclui dependências, dados de teste, caches e ambientes. Nenhum remoto foi configurado e nenhum push foi realizado. |
| 24 | Está preparado para deploy Vercel independente? | Dispensado | O escopo final solicitado exige somente código-fonte no GitHub e execução local. `vercel.json` e `.vercelignore` foram removidos da edição acadêmica. Não há deploy a realizar. |
| 25 | O original permanece intacto? | Atendido | Comparação SHA-256 dos 15.835 arquivos originais e `git status` sem alterações. Nenhum arquivo original foi usado como destino de escrita; instalação, compilação e testes ocorrem na edição acadêmica ou na cópia temporária. |

As verificações de execução e seus resultados estão em [VALIDACAO.md](VALIDACAO.md). Os itens acima avaliam a aplicação e sua preparação técnica. A entrega acadêmica ainda depende dos comentários escritos pela dupla, do PDF autoral e da publicação autorizada do link do repositório.

**Resultado da revisão:** 24 itens técnicos atendidos e o item 24 dispensado por orientação do responsável pela entrega. A cópia limpa instalou, iniciou, compilou e passou nos nove grupos de testes. Os comentários autorais exigidos no código e o PDF final continuam pendentes de elaboração pessoal pela dupla e são necessários para concluir a entrega acadêmica.

## Comentários e persistência

Não foram encontrados comentários redundantes no código da aplicação ou da suíte. Não houve remoção de licenças ou avisos legais. O código permaneceu legível, sem explicações prontas em nome dos integrantes.

Os pontos prioritários para os comentários da dupla são `PlantioService.salvarDados`, `PlantioService.carregarDados`, seu construtor e a inicialização única dos exemplos. O [roteiro de estudo](docs/ESTUDO-E-CAPTURAS.md) indica os trechos e os screenshots que precisam de complemento com código.

## Limpeza e independência

- Nenhuma configuração, dependência, integração, arquivo de ambiente ou credencial do backend original foi encontrada no projeto acadêmico.
- Todos os assets usados pela aplicação são locais e referenciados; fontes e licenças foram mantidas.
- A checagem TypeScript passou com `noUnusedLocals` e `noUnusedParameters`, agora habilitados no projeto.
- Nenhum arquivo necessário ao funcionamento foi identificado como ignorado pelo Git. `node_modules`, `dist`, `.angular` e `outputs` são gerados e não precisam ser versionados.
- A configuração e a lista de exclusões da Vercel foram retiradas porque a entrega será pelo GitHub com execução local. `package-lock.json`, fontes, assets e configurações Angular foram mantidos.
- Não havia arquivos herdados desnecessários para excluir. Não foram apagados recursos legais ou evidências de testes.

## Como publicar no GitHub, após autorização

O commit inicial foi preparado localmente com a identidade Git já configurada, sem importar o histórico do original. Na pasta acadêmica, confira o estado do repositório:

```bash
git status
git log -1 --oneline
```

Crie um repositório vazio chamado `floresce-conquista-academico` na sua conta, sem inicializar README ou licença pelo GitHub, e use a URL real fornecida pelo serviço:

```bash
git remote add origin URL_REAL_DO_REPOSITORIO
git push -u origin main
```

O texto `URL_REAL_DO_REPOSITORIO` deve ser substituído, não é um endereço sugerido. Depois, acrescente o link no README e no PDF da dupla. Nenhum comando de envio foi executado. O professor poderá baixar o código, instalar com `npm install` e executar com `ng serve`, usando o CLI no PATH, ou `npx ng serve` com o CLI local.

Não é necessário realizar deploy. Nenhuma conta, domínio ou configuração externa foi alterada.
