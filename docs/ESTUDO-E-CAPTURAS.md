# Apoio técnico para estudo e capturas

Esta lista organiza onde estudar o código e quais estados capturar. Não é o texto do PDF de entrega. A explicação e os comentários autorais cabem à dupla.

## Onde escrever os comentários da dupla

O código da aplicação e dos testes foi revisado: não havia comentários redundantes para remover. Não foram acrescentadas explicações prontas no lugar da dupla. Os avisos e as licenças dos recursos visuais foram preservados.

Os principais pontos para comentar estão em [PlantioService](../src/app/services/plantio.service.ts):

- **Linha 50, construtor:** entrada do carregamento quando o service é criado.
- **Linha 94, `salvarDados`:** montagem do objeto, `JSON.stringify`, `localStorage.setItem` e tratamento de falha na escrita.
- **Linha 111, `carregarDados`:** `localStorage.getItem`, primeira abertura com exemplos, `JSON.parse`, validação, restauração da lista e da meta.
- **Linha 150 em diante:** inclusão única dos exemplos em cadernos da versão anterior.
- **Método `registroValido`:** verificação dos registros antes de aceitar o conteúdo salvo.

As linhas acima correspondem à revisão final; ao inserir seus comentários, a numeração pode mudar. Usem os nomes dos métodos como referência principal.

| Trecho | Questões para estudar e explicar com suas palavras |
| --- | --- |
| `PlantioService` → `salvarDados` | Qual objeto é salvo? Por que usar JSON.stringify? Qual a função da chave exclusiva? Em quais eventos o método é chamado? |
| `PlantioService` → construtor e `carregarDados` | Quando ocorre a leitura? Como o JSON vira um objeto? O que acontece quando a chave não existe? |
| `carregarDados` e `registroValido` | Por que conferir versão, datas, espécie, situação e IDs repetidos? Por que evitar sobrescrever o conteúdo na abertura? |
| `try/catch` e `avisoPersistencia` | Como a aplicação comunica bloqueio, falta de espaço ou dados inválidos? Qual a diferença entre memória e armazenamento persistente? |
| `criarPlantiosExemplo`, `carregarDados` e `exemplosInicializados` | Como os três exemplos entram uma única vez? Como a atualização preserva registros antigos? Por que exemplos removidos não reaparecem? |
| `registros`, `plantios` e `computed` | Como as duas telas compartilham a mesma lista? Por que os indicadores mudam após uma operação? |
| `PlantioCardComponent` | Que dado entra por input()? O que cada output() envia? Qual componente realmente modifica a lista? |
| Página de plantios | Como ngModel liga cada campo ao objeto? O que faz ngSubmit? Como @for e track usam o ID? |
| Configuração e rotas | Qual a função de provideRouter, routerLink e RouterOutlet? Por que há redirecionamento inicial? |
| Página de impacto | Como calcular progresso e percentual concluído? Quais registros contam como árvores plantadas? |

Use exemplos do código que vocês executaram. Escrevam os comentários próximos aos métodos correspondentes após compreender as etapas; evitem copiar explicações prontas.

## Screenshots e evidências de cada requisito

| O que comprovar | Screenshot sugerido | Complemento de código |
| --- | --- | --- |
| Aplicação Angular e execução | Terminal com `npm install`, `ng serve` ou `npx ng serve`, e aplicação aberta | `package.json`, `angular.json`, `src/main.ts` |
| Lista, `@for` e componente | Tela de plantios com cards de situações diferentes | Bloco `@for` na página e `PlantioCardComponent`; a tela sozinha não comprova a sintaxe |
| Cadastro, formulário e `ngModel` | Formulário preenchido e lista após salvar | `[(ngModel)]`, FormsModule, `(ngSubmit)` e `adicionar` |
| Conclusão e `output()` | Um card antes e depois de “Concluir hoje”, com indicadores alterados | Outputs `concluir`/`remover` e eventos conectados à página pai |
| Remoção | Lista antes e depois da remoção do mesmo registro | `PlantioService.remover` |
| Service e persistência | Registro preservado após reload e após reabrir o navegador no mesmo endereço | Captura de `salvarDados`, `carregarDados` e dos comentários escritos pela dupla |
| Segunda tela e roteamento | Barra de endereço em `/impacto`, navegação visível e indicadores | `app.routes.ts`, `provideRouter`, `routerLink` e `RouterOutlet` |
| Diferencial criativo | Meta editada e barra de progresso consistente com árvores realizadas | `definirMeta`, `progresso` e formulário da meta |
| Origem dos exemplos | Cards com o selo de exemplo e aviso do impacto | `models/plantios-exemplo.ts` |
| Responsividade | As duas telas em largura de celular | CSS responsivo em `src/styles.css` |
| Compilação | Terminal com `ng build` ou `npx ng build` concluído | Saída `dist/floresce-conquista-academico/browser/` |

Componentes, sintaxes, service e persistência exigem evidências de código além dos screenshots da interface. Identifiquem os dois integrantes no PDF e escrevam suas próprias legendas.

## Sequência sugerida para as capturas

1. Tela inicial com os três exemplos identificados e seus indicadores; opcionalmente, estado vazio após removê-los.
2. Formulário preenchido com espécie, local, data, situação e observação opcional.
3. Lista com pelo menos um planejado e um realizado, incluindo os quatro indicadores.
4. O mesmo plantio antes e depois de “Concluir hoje”, mostrando a atualização dos indicadores.
5. Lista após uma remoção.
6. Lista preservada depois de recarregar e de fechar/reabrir o navegador no mesmo endereço.
7. Segunda tela com a navegação, diversidade de espécies realizadas e percentual concluído.
8. Meta pessoal alterada, com progresso correspondente aos registros cadastrados.
9. Exibição no celular.
10. Trechos de código e comentários autorais que evidenciem @for, ngModel, input/output, service, persistência e roteamento.

As capturas automatizadas em `outputs/` são de QA com dados de teste. Para o PDF, façam suas próprias capturas com registros escolhidos pela dupla e escrevam as legendas.

## Conferência final pela dupla

- Instalar e executar em uma pasta própria, seguindo o README.
- Conferir os comentários autorais, principalmente salvar e carregar dados.
- Escrever problema, solução e explicações do PDF com palavras próprias.
- Inserir nomes dos integrantes, nome da aplicação e link real do GitHub.
- Conferir o enunciado original quanto à entrega e ao prazo. Envio de e-mail não faz parte da preparação automática.
