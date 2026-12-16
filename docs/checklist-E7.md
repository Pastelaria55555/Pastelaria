# Checklist E7 — Frameworks e finalização de conteúdos

| Requisito | Estado | Evidência / verificação |
| --- | --- | --- |
| Comparação do mesmo componente em Bootstrap, Foundation e W3.CSS | Concluído | [comparacao.html](../comparacao.html) mostra o cartão equivalente em três amostras isoladas por iframe. |
| Tabela com pelo menos cinco critérios medidos e método explicado | Concluído, com critérios qualitativos identificados | A tabela inclui oito critérios e descreve contagem, medição HTTP, inspeção documental e teste de teclado na página de comparação. Bytes e foco são observações datadas, não propriedades universais das frameworks. |
| Decisão fundamentada sobre a framework do sítio final, até uma página | Concluído | [decisao.md](./decisao-framework/decisao.md) recomenda manter Bootstrap 5.3.9 por continuidade e adequação ao trabalho existente. |
| Experiência com IA: artigo, cinco imagens, grelha de avaliação e pedidos registados | Parcial quanto à rastreabilidade literal | [artigo.md](./artigo-E7/artigo.md) contém cinco imagens com alt; [registo-IA.md](./artigo-E7/registo-IA.md) contém sínteses dos pedidos e a grelha. Os prompts originais literais não estão arquivados. |
| Conteúdo das páginas finalizado | Revisto nesta etapa | As cinco páginas do sítio foram inspecionadas; corrigidos a referência de domingo com data passada e o rótulo de bolo divergente. Os valores do menu e a história são apresentados como conteúdo fictício do projeto. |
| Corrigir pelo menos 80% dos problemas da auditoria E6 | Concluído segundo os problemas WAVE registados | O relatório E6 identifica duas ocorrências WAVE: ligação “Início” redundante e badge “Forno diário” pequena. Ambas foram corrigidas; o relatório regista zero alertas nas três páginas repetidas. Não existe no repositório captura do estado WAVE anterior às correções; as capturas existentes registam o estado corrigido. |

## Validação técnica efetuada em 16-12-2026

- **Nu Html Checker (vnu 26.12.12):** as seis páginas do sítio e as três amostras E7 foram carregadas individualmente. As nove terminaram com “No errors or warnings to show”.
- **W3C CSS Validator (CSS Level 3 + SVG):** `css/style.css`, `css/bootstrap-custom.css` e `docs/decisao-framework/amostras/comparacao.css` não apresentaram erros. `style.css` teve um aviso não bloqueante: o botão em hover usa a mesma cor no fundo e na borda; as outras duas folhas não apresentaram avisos.
- **Verificação local:** nove documentos HTML com idioma `pt-PT`, um H1 e título único; 16 imagens HTML com `alt`; oito SVG analisados como XML; nenhuma referência relativa ou fragmento local quebrado detetado.
- **Navegador:** as seis páginas foram abertas a 360 px e 1280 px, sem overflow horizontal; as imagens HTML carregaram. Foi percorrida a navegação com `Tab`. Nas três amostras, os links receberam foco visível: sombra Bootstrap de 4 px, contorno Foundation de 1 px e contorno W3.CSS de 3 px.
- **Formulário:** com dados exclusivamente fictícios, os campos vazios foram inválidos e uma submissão preenchida passou na validação nativa; confirmou-se que o método GET coloca os valores no URL. Não existe código de receção ou armazenamento.
- **Histórico de auditoria:** não foi repetido Lighthouse nem WAVE nesta validação. Os resultados E6 são os registados nas capturas e no [relatório de auditoria](./relatorio-auditoria-E6.md); não são resultados das alterações atuais.

## Git

A entrega E7 foi registada no commit `733b758`, identificado pela tag `E7`. A branch `main` integra também os commits remotos do grupo; a tag `E7` aponta para o commit específico da entrega E7.
