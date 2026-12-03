# Migração CorrigeGo → Avallia

Plano apenas; nada foi aplicado. Linhas conforme o código em 03/12/2026.

## Arquivos

| Arquivo | Linhas | O que vira o quê |
|---|---|---|
| `.env.example` | 29 | `MAIL_FROM="Avallia <nao-responda@avallia.app>"` (domínio verificado no Resend antes) |
| `apps/api/src/lib/auth/auth.ts` | 104 | `issuer: 'Avallia'`. Quem já ativou 2FA por app continua vendo o nome antigo no autenticador |
| `apps/api/src/lib/mail/mail.ts` | 30, 53, 76, 93, 116, 145, 166, 199, 225, 253, 282 | assuntos conforme `emails/README.md`; nos demais, "— Corrige Go" → "— Avallia"; tirar o foguete do boas-vindas |
| `apps/api/src/lib/mail/templates/access-grant-reminder-email.tsx` | 89 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/api/src/lib/mail/templates/delete-account-verification-email.tsx` | 47, 61 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/api/src/lib/mail/templates/email-brand-header.tsx` | 5, 16, 22 | `corrigego-symbol-violet.png` → `symbol-violet.png` (de `logo/png/`) com nome novo `avallia-symbol-violet.png`; `alt="Avallia"`; texto "Avallia" em uma cor |
| `apps/api/src/lib/mail/templates/invite-email.tsx` | 48, 57, 86 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/api/src/lib/mail/templates/new-login-email.tsx` | 53, 66, 133, 138, 141 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); contato@corrigego.com.br → contato@avallia.app |
| `apps/api/src/lib/mail/templates/payment-failed-email.tsx` | 61, 84 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/api/src/lib/mail/templates/payment-received-email.tsx` | 63, 112 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/api/src/lib/mail/templates/reset-password-email.tsx` | 61, 101, 106, 109 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); contato@corrigego.com.br → contato@avallia.app |
| `apps/api/src/lib/mail/templates/subscription-cancelled-email.tsx` | 46, 59, 83 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/api/src/lib/mail/templates/two-factor-otp-email.tsx` | 57, 82, 87, 90 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); contato@corrigego.com.br → contato@avallia.app |
| `apps/api/src/lib/mail/templates/verify-email.tsx` | 57, 89, 96, 101, 104 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); contato@corrigego.com.br → contato@avallia.app |
| `apps/api/src/lib/mail/templates/welcome-email.tsx` | 77, 140, 143, 152, 157, 160 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); contato@corrigego.com.br → contato@avallia.app |
| `apps/web/public/corrigego-app-icon.svg` | 1 | excluir; usar `launch/web/avallia-app-icon.svg` |
| `apps/web/public/favicon.svg` | 1 | substituir por `launch/web/favicon.svg` |
| `apps/web/public/site.webmanifest` | 2 | substituir por `launch/web/site.webmanifest` |
| `apps/web/src/app/(admin)/admin/atividade/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(admin)/admin/convites/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(admin)/admin/cortesias/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(admin)/admin/disciplinas/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(admin)/admin/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(admin)/admin/privilegiados/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(admin)/admin/sessoes/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(admin)/admin/usuarios/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(private)/dashboard/configuracoes/page.tsx` | 24 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(private)/dashboard/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(private)/dashboard/turmas/[id]/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(private)/dashboard/turmas/[id]/provas/[examId]/corrigir/page.tsx` | 7, 8 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(private)/dashboard/turmas/[id]/provas/[examId]/page.tsx` | 5, 6 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(private)/dashboard/turmas/page.tsx` | 6 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(public)/(auth)/convite/[token]/page.tsx` | 5, 6 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(public)/(auth)/criar-conta/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(public)/(auth)/entrar/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(public)/(auth)/erro-autenticacao/page.tsx` | 8 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(public)/(auth)/layout.tsx` | 28, 43, 130 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); wordmark `Corrige<span>Go</span>` → logo `horizontal.svg` ou texto "Avallia" em uma cor; revisar promessas listadas em `audit.md` |
| `apps/web/src/app/(public)/(auth)/recuperar-senha/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(public)/(auth)/redefinir-senha/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(public)/(auth)/verificar-email/page.tsx` | 5 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(public)/_components/faq-section.tsx` | 35 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/app/(public)/_components/hero-section.tsx` | 29 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); revisar promessas listadas em `audit.md` |
| `apps/web/src/app/(public)/_components/landing-footer.tsx` | 24, 72, 73, 91, 96 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); wordmark `Corrige<span>Go</span>` → logo `horizontal.svg` ou texto "Avallia" em uma cor; contato@corrigego.com.br → contato@avallia.app; conferir o WhatsApp |
| `apps/web/src/app/(public)/_components/landing-header.tsx` | 19 | wordmark `Corrige<span>Go</span>` → logo `horizontal.svg` ou texto "Avallia" em uma cor |
| `apps/web/src/app/(public)/pricing/page.tsx` | 29, 110, 113, 232, 235, 288, 289, 307, 312 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); wordmark `Corrige<span>Go</span>` → logo `horizontal.svg` ou texto "Avallia" em uma cor; quadrado com "G" → símbolo (`BrandIcon` novo), no cabeçalho e no rodapé; contato@corrigego.com.br → contato@avallia.app; conferir o WhatsApp 5511999999999 (parece exemplo) |
| `apps/web/src/app/(public)/privacidade/page.tsx` | 35, 49, 52, 136, 181, 197, 234, 237, 249, 252, 303, 304, 322, 327 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); wordmark `Corrige<span>Go</span>` → logo `horizontal.svg` ou texto "Avallia" em uma cor; quadrado com "G" → símbolo (`BrandIcon` novo), no cabeçalho e no rodapé; contato@corrigego.com.br → contato@avallia.app; privacidade@corrigego.com.br → privacidade@avallia.app; revisão jurídica do texto, da razão social e da menção à marca |
| `apps/web/src/app/(public)/termos/page.tsx` | 35, 37, 49, 52, 124, 137, 148, 188, 215, 218, 230, 233, 284, 285, 303, 308 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); wordmark `Corrige<span>Go</span>` → logo `horizontal.svg` ou texto "Avallia" em uma cor; quadrado com "G" → símbolo (`BrandIcon` novo), no cabeçalho e no rodapé; contato@corrigego.com.br → contato@avallia.app; revisão jurídica do texto, da razão social e da menção à marca |
| `apps/web/src/app/layout.tsx` | 14, 15, 21, 22, 23, 31, 37 | `metadataBase` e `url` → https://avallia.app; título "Avallia: da prova à nota"; descrição → "Crie provas com IA e corrija pela foto do celular." (a atual promete "em minutos" e "total privacidade"); `siteName` "Avallia"; imagem OG 1200×630 (hoje declara 1600×455); `alt` "Avallia" |
| `apps/web/src/app/not-found.tsx` | 8, 63, 66 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); contato@corrigego.com.br → contato@avallia.app |
| `apps/web/src/components/admin/access-grants/adicionar-email-privilegiado-dialog.tsx` | 77 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/components/admin/admin-sidebar.tsx` | 53 | wordmark `Corrige<span>Go</span>` → logo `horizontal.svg` ou texto "Avallia" em uma cor |
| `apps/web/src/components/auth/entrar-form.tsx` | 65 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/components/brand-icon.tsx` | 12 | trocar os 5 paths pelo de `logo/symbol.svg`; `<title>Avallia</title>`; no escuro usar #9281D5 (`logo/symbol-dark.svg`) |
| `apps/web/src/components/dashboard/dashboard-overview.tsx` | 429 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/components/dashboard/dashboard-sidebar.tsx` | 53 | wordmark `Corrige<span>Go</span>` → logo `horizontal.svg` ou texto "Avallia" em uma cor |
| `apps/web/src/components/dashboard/onboarding-tour.css` | 1, 13, 19, 25, 30, 31, 36, 42, 54, 55, 59, 65, 66, 70 | classe `corrigego-tour` → `avallia-tour` (CSS e TSX juntos) |
| `apps/web/src/components/dashboard/onboarding-tour.tsx` | 25 | classe `corrigego-tour` → `avallia-tour` (CSS e TSX juntos) |
| `apps/web/src/components/dashboard/onboarding-tour.utils.ts` | 3, 18 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); chave `corrigego:onboarding-tour-completed` → `avallia:…`, lendo também a antiga para o tour não reaparecer |
| `apps/web/src/components/dashboard/turma-form.tsx` | 90 | contato@corrigego.com.br → contato@avallia.app |
| `apps/web/src/components/dashboard/turmas-list.tsx` | 43 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `apps/web/src/lib/auth-error-messages.ts` | 29 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `docs/README.md` | 1, 3 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `docs/design-system.md` | 1 | nome → Avallia; acrescentar os pares de `palette.md` |
| `docs/requisitos.md` | 1 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `packages/ui/src/components/accordion.stories.tsx` | 39 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `packages/ui/src/components/button.stories.tsx` | 298, 302 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); https://corrigego.com.br → https://avallia.app |
| `packages/ui/src/components/footer.stories.tsx` | 25, 51, 130, 136, 147, 162 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); wordmark `Corrige<span>Go</span>` → logo `horizontal.svg` ou texto "Avallia" em uma cor; quadrado com "G" → símbolo (`BrandIcon` novo), no cabeçalho e no rodapé; contato@corrigego.com.br → contato@avallia.app; https://corrigego.com.br → https://avallia.app |
| `packages/ui/src/components/footer.test.tsx` | 16, 29 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `packages/ui/src/components/header.stories.tsx` | 31, 61, 95 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); wordmark `Corrige<span>Go</span>` → logo `horizontal.svg` ou texto "Avallia" em uma cor; quadrado com "G" → símbolo (`BrandIcon` novo), no cabeçalho e no rodapé |
| `packages/ui/src/components/header.test.tsx` | 15, 29, 41, 46 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia") |
| `packages/ui/src/components/sidebar.stories.tsx` | 42, 51, 63 | "Corrige Go"/"CorrigeGo" → "Avallia" (com "a": "na Avallia", "da Avallia"); quadrado com "G" → símbolo (`BrandIcon` novo), no cabeçalho e no rodapé; story `CorrigeGoSidebar` → `AvalliaSidebar` |

## Arquivos sem texto antigo que também mudam
| Arquivo | Mudança |
|---|---|
| `apps/web/public/favicon.ico`, `favicon-16/32/48.png`, `apple-touch-icon.png`, `icon-192/512.png`, `maskable-512.png` | copiar de `launch/web/` |
| `apps/web/public/og-image.png` | `launch/og-image.png` |
| `apps/web/public/corrigego-symbol-violet.png` | `logo/png/symbol-violet.png` como `avallia-symbol-violet.png`; manter o antigo no ar, pois e-mails já enviados apontam para ele |
| `apps/web/public/email-logo.png` (novo) | `launch/email-logo.png` |
| `packages/ui/src/styles/globals.css` e `apps/web/src/app/globals.css` | `--*-foreground` de sucesso, alerta, erro e info → #0C0D0E; tokens de texto de estado e link escuro #9281D5 (`tokens.css`); borda de campo #757D84 |
| Componentes que usam `text-primary` ou `text-success/warning/destructive/info` | usar os tokens de texto novos |

## Domínio e integrações
- Registrar **avallia.app** (sem registro em 03/12/2026) e resolver o risco de marca de `naming.md`.
- `.app` exige HTTPS. Atualizar `WEB_URL`, URL da API, CORS/origens confiáveis e variáveis `NEXT_PUBLIC_*` na hospedagem.
- Redirecionar corrigego.com.br para avallia.app com 301, mantendo o caminho; manter o domínio antigo registrado.
- Google OAuth: novas origens e URIs de redirecionamento; nome e logo na tela de consentimento (pode exigir nova verificação).
- Resend: verificar avallia.app (SPF, DKIM, DMARC) antes de trocar `MAIL_FROM`.
- Criar contato@ e privacidade@avallia.app; encaminhar os antigos.
- Asaas: URL do webhook, nome na fatura e descrição das cobranças.
- Analytics, Search Console, nomes nas redes e, se houver, lojas de app.
- Trocar de domínio encerra as sessões abertas: avisar que será preciso entrar de novo.

## Aviso aos usuários
E-mail antes da troca: "O Corrige Go passa a se chamar Avallia. Sua conta, turmas e provas continuam as mesmas. A partir de [preencher: data], acesse avallia.app e entre de novo." Repetir como faixa no painel por [preencher: prazo].
Folhas de prova já impressas: conferir se o QR Code contém o domínio antigo antes de desligar qualquer rota.

## Ordem e volta atrás
1. Marca (INPI) e domínio. 2. DNS, Resend, OAuth, e-mails. 3. Branch com código, assets e testes. 4. Preview. 5. Virada do domínio e 301. 6. Aviso.
Voltar: reverter o commit, restaurar variáveis e retirar o 301 (publicar como 302 nos primeiros dias, porque o 301 fica em cache no navegador).

