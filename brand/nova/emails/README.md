# E-mails

| Arquivo | Assunto | Pré-cabeçalho |
|---|---|---|
| verificacao | Confirme seu e-mail na Avallia | Falta um passo para ativar sua conta. |
| boas-vindas | Sua conta na Avallia está pronta | Comece criando uma prova. |
| redefinir-senha | Redefina sua senha da Avallia | O link vale por 1 hora. |
| novo-login | Novo login na sua conta Avallia | Confira o dispositivo e o horário. |
| codigo-2fa | Seu código de acesso à Avallia | Use o código para concluir o login. |
| convite | Seu convite para o Pro da Avallia: {{meses}} meses | Sem cadastrar cartão. |
| cortesia-30-dias | Sua cortesia do Pro acaba em 30 dias | O acesso vai até {{data_fim}}. |
| cortesia-7-dias | Faltam 7 dias de cortesia do Pro | Termina em {{data_fim}}. |
| cortesia-1-dia | Sua cortesia do Pro termina amanhã | Suas turmas e provas continuam salvas. |

HTML de referência; o produto usa React Email, então a aplicação é levar estes textos para os templates atuais.
`{{nome}}` vazio: o código deve trocar "Olá, {{nome}}." por "Olá.".
A imagem `https://avallia.app/email-logo.png` ainda não existe: publicar `launch/email-logo.png` nesse endereço.
Não reescritos aqui: exclusão de conta, pagamento confirmado, pagamento falhou e assinatura cancelada (só trocam o nome; ver `migration.md`).
