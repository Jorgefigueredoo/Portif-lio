# jorgefigueredo.com.br

Página de venda em Next.js. A home vende o serviço, `/sobre` guarda a trajetória técnica e `/privacidade` traz a política de dados.

## Rodar

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

## Formulário de orçamento

O navegador envia para `/api/lead`, que valida, barra robô e repassa ao webhook. As variáveis ficam só no servidor:

| Variável | Uso |
|---|---|
| `LEAD_WEBHOOK_URL` | Endereço que recebe o pedido |
| `LEAD_WEBHOOK_TOKEN` | Segredo enviado no header `x-webhook-token` |

Sem elas, a rota devolve 503 e a página oferece o WhatsApp.

O webhook recebe este JSON e deve responder 2xx em até 10 segundos:

```json
{
  "data_entrada": "2026-12-26 19:54:00",
  "precisa": "Site",
  "negocio": "Oficina mecânica",
  "tempo": "Responder preço no WhatsApp",
  "nome": "Maria",
  "email": "maria@exemplo.com",
  "whatsapp": "81900000000",
  "consentimento": true
}
```

A planilha precisa de uma coluna `data_entrada` (horário do Recife) e de uma `ultimo_contato`, atualizada à mão. A política promete apagar os dados 12 meses após o último contato.

### Limite de envios

A rota aceita 5 envios por IP a cada 10 minutos e responde 429 depois disso. A contagem fica na memória de cada instância do servidor. Para um limite que não dependa da instância, crie uma regra de Rate Limit no Firewall da Vercel para o caminho `/api/lead`, por IP.
