# Configuração do WhatsApp

## Como Configurar o Número do WhatsApp

A integração com WhatsApp está implementada na página de carrinho. Para usar em produção, você precisa:

### 1. Atualizar o Número do WhatsApp

Abra o arquivo `client/src/pages/Cart.tsx` e procure pela linha:

```javascript
const phoneNumber = "5511999999999"; // Formato: 55 + DDD + número
```

Substitua `5511999999999` pelo seu número real no formato:
- **55** = código do país (Brasil)
- **11** = DDD (código de área)
- **99999999** = seu número de telefone

**Exemplo:** Para o número (21) 98765-4321, use: `5521987654321`

### 2. Teste a Integração

1. Acesse a página da loja
2. Clique em "Login" e crie uma conta (ou use dados de teste)
3. Adicione alguns produtos ao carrinho
4. Clique em "Enviar Pedido via WhatsApp"
5. Você será redirecionado para o WhatsApp Web com a mensagem pré-preenchida

### 3. Mensagem Automática

A mensagem enviada inclui:
- Nome do cliente
- Telefone do cliente
- Email do cliente
- Lista de produtos com quantidades e preços
- Total do pedido

**Exemplo de mensagem:**
```
*Novo Pedido - Doces Finos*

*Cliente:* João Silva
*Telefone:* (11) 98765-4321
*Email:* joao@email.com

*Itens do Pedido:*
• Brigadeiro Gourmet x2 - R$ 11.00
• Trufa de Chocolate x1 - R$ 6.00

*Total:* R$ 17.00

Obrigado! Confirme seu pedido.
```

## Dicas de Uso

- O cliente precisa ter o WhatsApp instalado ou acessar via WhatsApp Web
- A mensagem é pré-preenchida, mas o cliente pode editá-la antes de enviar
- Após enviar, o carrinho é automaticamente limpo
- O número deve estar disponível no WhatsApp para receber mensagens

## Suporte

Se tiver dúvidas sobre a configuração, consulte a documentação oficial do WhatsApp Business API.
