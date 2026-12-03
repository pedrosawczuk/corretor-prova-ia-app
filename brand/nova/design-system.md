# Design system

Tokens em `tokens.css`; componentes em `components.html`. Os valores são os atuais de `docs/design-system.md`. No produto, aplicar sobre `packages/ui`, sem criar componentes paralelos.

| Componente | Quando usar |
|---|---|
| Botão primário | a ação principal da tela, uma só |
| Secundário | alternativa ou cancelar |
| Texto | ação de baixa ênfase |
| Perigo | excluir; sempre com confirmação |
| Campo | rótulo sempre visível; erro em texto |
| Card clicável / selecionado | escolher um item; seleção com borda e marca, não só cor |

Raios: 4, 8, 12, 16px e pílula. Espaços: 4, 8, 16, 24, 32, 48px. Área de toque: 44px.
`--color-border` é decorativa; campos usam `--color-border-strong` (#757D84), que dá 3:1 ou mais nos dois temas. Isso é um acréscimo aos valores atuais, cujo campo usa #D4D6D8.
