# Validação técnica

Execução local em 30/11/2026, Windows, Node 24.15.0, npm 11.12.1 e Chrome headless. Este documento registra verificações técnicas; não substitui o PDF acadêmico autoral.

## Revisão final e instalação limpa

Na auditoria anterior, foi criada uma pasta temporária com **41 arquivos candidatos ao primeiro commit**, obtidos por `git ls-files --cached --others --exclude-standard`. A cópia começou sem `node_modules`, `dist`, `.angular`, `.git`, dados do navegador ou vínculo com a pasta original. Dois desses arquivos eram configurações Vercel, retiradas posteriormente quando a entrega foi limitada ao GitHub e à execução local.

Local da cópia de verificação: `../task-qa/entrega-limpa-final-1796078005721674700/`. Essa pasta fica fora do repositório acadêmico e não faz parte da entrega.

- `npm install`: aprovado; 408 pacotes instalados, sem modificar os arquivos copiados ou o lockfile.
- `ng build`: aprovado pelo CLI instalado na própria cópia, com 336,12 kB iniciais e sem alertas de orçamento.
- `ng serve`: aprovado em `http://127.0.0.1:4310`; o CLI local foi colocado no PATH somente daquele processo, sem instalação global ou alteração permanente de ambiente.
- Chrome no servidor de desenvolvimento: `/plantios` e `/impacto` responderam HTTP 200, renderizaram e navegaram por `routerLink`, sem erros JavaScript.
- `npm test`: nove grupos aprovados no build da cópia limpa, cobrindo cadastro, conclusão, remoção, persistência, navegação, indicadores, dez espécies, exemplos e falhas de armazenamento.
- Persistência: aprovada após recarregar, fechar a aba e encerrar/reabrir o navegador com o mesmo perfil isolado.
- Responsividade: aprovada em 320, 390, 768, 1024, 1440 e 1920 px.
- TypeScript: aprovado com `noUnusedLocals` e `noUnusedParameters`; nenhum import ou parâmetro sem uso foi encontrado.
- Auditoria de produção: zero vulnerabilidades. A instalação completa mantém 16 avisos moderados nas dependências de desenvolvimento do CLI.
- Fontes e assets: 33 arquivos necessários conferidos contra o `.gitignore`, nenhum ignorado. Nenhum asset sem referência ou conexão de backend nos fontes de execução foi encontrado.
- A verificação anterior de rewrite Vercel não se aplica ao escopo final. Os arquivos de hospedagem foram removidos; a navegação local continua pelo Angular Router.

Os resultados detalhados da suíte estão em `outputs/test-results.json` dentro da cópia limpa. O teste do `ng serve` está em `../task-qa/clean-serve-results.json`. O servidor temporário foi encerrado depois das verificações.

## Verificações funcionais

| Verificação | Resultado |
| --- | --- |
| Instalação com `npm install` | Aprovada, com lockfile próprio |
| Build Angular de produção (`npm run build`, que executa `ng build`) | Aprovado, sem erros ou alertas de orçamento |
| `ng serve` | Aprovado na cópia limpa, na porta temporária 4310; as duas rotas retornaram HTTP 200 e renderizaram no Chrome |
| Cadastro | Aprovado para planejados e realizados, com validação de espécie, local e data |
| Exemplos iniciais | Três exemplos identificados, baseados em plantios reais; indicadores iniciais de 3 árvores, 3 espécies e 30% da meta padrão |
| Atualização de caderno existente | Exemplos acrescentados uma única vez, preservando registros e meta; sem reaparecimento após remoção |
| Dez espécies | Seleção conferida e cadastro/persistência testados para as sete opções acrescentadas |
| Conclusão | Aprovada; mantém data planejada e registra o dia real de conclusão |
| Remoção | Aprovada; persiste e recalcula indicadores |
| Persistência | Aprovada após reload, fechar/reabrir aba e encerrar/reabrir o navegador com o mesmo perfil |
| Roteamento | Aprovado por links, acesso direto a `/plantios` e `/impacto`, títulos e redirecionamento inicial |
| Indicadores | Aprovados: totais, planejados/realizados, espécies distintas, percentual concluído e meta |
| Meta pessoal | Aprovada: alteração, persistência, rejeição de zero/fracionário e progresso limitado a 100% |
| Falhas de dados | Aprovadas: JSON inválido, versão desconhecida, datas inválidas, IDs duplicados e registros incompletos |
| Falhas de armazenamento | Aprovadas: bloqueio de leitura/escrita, falta de espaço e aviso de alterações apenas em memória |
| Responsividade | Aprovada sem overflow horizontal em 320, 390, 768, 1024, 1440 e 1920 px |
| Teclado e modal | Aprovados: foco contido com Tab, fechamento por Escape e foco restaurado |
| Recursos visuais | Imagens carregadas, fontes locais e inspeção visual de capturas desktop/celular |
| Texto de usuário | Conteúdo com marcação HTML permaneceu texto; nenhum código foi executado |
| Console e rede | Zero erros JavaScript e zero requisições externas durante os fluxos da suíte |
| Credenciais | Nenhum indício nos fontes examinados; nenhum `.env`, token, configuração privada ou referência de execução à pasta original |
| Assets reutilizados | Oito arquivos comparados por SHA-256, idênticos aos originais; sprite de ícones ampliado somente na cópia |
| Git independente | Raiz própria, branch `main`, sem histórico importado; remoto `origin` configurado para o repositório GitHub autorizado |

## Evidências locais

- `tests/browser.mjs`: suíte reproduzível; nove grupos de cenários aprovados.
- `outputs/test-results.json`: resultados, tamanhos de tela e listas vazias de erros/requisições externas.
- `outputs/exemplos-390.png` e `exemplos-1440.png`: estado inicial com os três exemplos.
- `outputs/impacto-exemplos-390.png` e `impacto-exemplos-1440.png`: indicadores calculados dos exemplos.
- `outputs/plantios-vazio-desktop.png`: estado vazio, preparado na suíte após remover os exemplos.
- `outputs/plantios-390.png` e `plantios-1440.png`: registros de teste e indicadores.
- `outputs/formulario-390.png` e `formulario-1440.png`: formulário e navegação por teclado.
- `outputs/impacto-390.png` e `impacto-1440.png`: segunda tela, meta e progresso.

Os artefatos em `outputs/` são locais e ignorados pelo Git. Dados de teste foram criados apenas em perfis isolados. Nenhum plantio de teste foi inserido no projeto original ou no navegador pessoal do usuário.

## Limitações verificadas

- O npm audit de produção retornou zero vulnerabilidades. O audit completo informa 16 avisos moderados transitivos nas ferramentas de desenvolvimento do CLI 21, ligados a minimatch. Não foi aplicada a correção forçada que muda a versão principal do CLI.
- Testes executados em Chrome no Windows. Safari/iOS físico e outros navegadores não foram testados.
- Hospedagem da versão acadêmica foi dispensada; não há deploy pendente.
- Os comentários autorais do código, o PDF de entrega e o envio do link do GitHub permanecem sob responsabilidade da dupla. A identificação dos integrantes já está no README e nos créditos.
- Catálogo separado, mapa, autenticação e backend não fazem parte desta edição.

## Preservação do original

O projeto original foi usado apenas para leitura e cópia individual de recursos visuais. Seu `git status` permaneceu limpo. A comparação integral por SHA-256 confirmou 15.835 arquivos antes e depois, com zero arquivos adicionados, removidos ou alterados, incluindo Git, dependências e configurações locais. O resultado está registrado em `../task-qa/original-verification.json`.

A ficha pública do ipê-roxo foi consultada no site original em modo anônimo para conferir o plantio em 14/11/2026 na Rua Leôncio, Recreio. Nenhum cadastro, interação, configuração, banco, push ou deploy do original foi alterado. A aplicação acadêmica continua sem acesso a serviços externos durante seu uso.

## Arquivos da revisão de autoria e instalação limpa

Modificados: `README.md`, `VALIDACAO.md`, `docs/ESTUDO-E-CAPTURAS.md`, `tsconfig.json` e `.vercelignore`.

Adicionados: `CREDITOS.md` e `AUDITORIA.md`.

Removidos: nenhum. Não havia arquivos desnecessários herdados do original entre os candidatos ao Git. Dependências, assets, fontes, licenças, código funcional e testes existentes foram mantidos.

O README foi simplificado e contextualizado, os integrantes foram identificados nos créditos, o roteiro de evidências foi ampliado e as verificações de código sem uso foram habilitadas. Não foram acrescentadas funcionalidades.

## Preparação final para GitHub

A entrega agora se limita ao repositório independente `floresce-conquista-academico` e à execução local. Foram atualizados `README.md`, `AUDITORIA.md` e este relatório, e removidos `vercel.json` e `.vercelignore`. O link oficial e a explicação da adaptação foram mantidos. Nenhum fonte da aplicação, asset, dependência ou configuração Angular foi alterado nessa etapa.

O repositório tem 39 arquivos de entrega, branch `main` e commit inicial com a identidade Git já configurada. O envio do código foi autorizado para [guiisantozs/floresceconquista_unex](https://github.com/guiisantozs/floresceconquista_unex), configurado como `origin`. A instalação limpa e os nove grupos de testes registrados acima continuam correspondendo aos mesmos fontes de execução; a conferência final compara esses arquivos com a cópia testada. Não há deploy da versão acadêmica.
