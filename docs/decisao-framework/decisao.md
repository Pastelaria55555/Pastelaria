# Decisão de framework — E7

## Decisão

Manter **Bootstrap CSS 5.3.9** no sítio final. Já está integrado desde E6, a equipa conhece a grelha e os componentes usados chegam para as necessidades atuais. Uma migração exigiria reescrever classes e voltar a validar as páginas sem resolver um problema funcional identificado.

## Fundamentação

A comparação em [comparacao.html](../../comparacao.html) usa o mesmo cartão, conteúdo, imagem, preço e ligação em três amostras isoladas por iframe. As medições de CSS comprimido registadas em 16-12-2026 foram: Bootstrap 5.3.9 — 30 846 bytes; Foundation 6.9.0 — 17 637 bytes; W3.CSS 6.08 — 5 845 bytes. W3.CSS é o menor neste teste, mas o tamanho do ficheiro completo não determina sozinho a escolha.

No Chrome 150.0.7871.250, os três links foram alcançados com `Tab`. O foco Bootstrap mostrou sombra azul de 4 px; Foundation, contorno automático laranja de 1 px; W3.CSS, contorno azul sólido de 3 px. A semântica, a imagem com `alt` e o link nativo vêm do HTML comum, não garantidos pela framework. A página de comparação descreve o teste e os limites das medições.

Bootstrap e Foundation oferecem cartões e opções de personalização; W3.CSS apresenta classes utilitárias e o menor CSS medido. Para este projeto, continuidade, familiaridade e compatibilidade com a personalização existente pesam mais do que uma redução de bytes. A comparação é demonstrativa: não se acrescentam Foundation nem W3.CSS ao sítio final.

## Fontes

[Bootstrap Cards](https://getbootstrap.com/docs/5.3/components/card/) · [Foundation Card](https://get.foundation/sites/docs/card.html) · [Foundation instalação](https://sites.get.foundation/installation.html) · [W3.CSS Cards](https://www.w3schools.com/w3css/w3css_cards.asp) · [W3.CSS versões](https://www.w3schools.com/w3css/w3css_downloads.asp).

**Limite:** os bytes referem-se às folhas completas servidas pelos CDNs na data indicada; variam com versão, compressão e servidor. A avaliação de foco descreve apenas estas amostras e não certifica conformidade WCAG.
