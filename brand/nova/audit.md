# Auditoria da marca atual (03/12/2026)

| Item | Hoje | Onde é definido |
|---|---|---|
| Nome | grafado "Corrige Go" e "CorrigeGo" | `apps/web/src/app/layout.tsx`, e-mails, docs, `site.webmanifest` |
| Domínio | corrigego.com.br, contato@corrigego.com.br | `layout.tsx`, rodapés, e-mails |
| Cores | primária #6E56CF, claro/escuro, 4 estados | `packages/ui/src/styles/globals.css` e `apps/web/src/app/globals.css` (tokens duplicados) |
| Fonte | Sora no app | `layout.tsx`, `docs/design-system.md` |
| Logo | cantos de scanner com visto; wordmark em Plus Jakarta Sans | `brand/corrigego/kit`, `components/brand-icon.tsx`, `apps/web/public` |
| Ícones | lucide-react, traço 1,5px | `docs/design-system.md` |
| Tom | promessas de tempo ("minutos, não fins de semana") | `apps/web/src/app/(public)/_components` |

## Inconsistências
- Nome em duas grafias.
- Em `/pricing` o cabeçalho e o rodapé usam um quadrado com a letra "G" no lugar da logo.
- Logo em Plus Jakarta Sans, app em Sora.
- Texto branco sobre as cores de estado reprova em contraste.
- #6E56CF como texto no fundo escuro dá 3,6:1.

## Afirmações do site sem comprovação no repositório (não reaproveitar sem confirmar)
- "8 a 12 horas por semana" (`pain-section.tsx`).
- "Testado por professores reais durante o beta" (`hero-section.tsx`).
- "40 alunos no intervalo do café" (`features-section.tsx`).
- "100% em conformidade com a LGPD" (`cta-section.tsx`).
- FAQ diz que fotos tiradas sem internet sincronizam depois; `docs/requisitos.md` (RNF02) descreve envio e processamento síncronos. Conferir.
- WhatsApp `5511999999999` parece número de exemplo (`landing-footer.tsx`, `pricing/page.tsx`).
