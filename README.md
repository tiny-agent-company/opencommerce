# opencommerce

**Let your AI agent buy from millions of online stores.**

opencommerce gives an agent one buy tool. A shopper says what they want, and the tool searches the stores, shows the products, builds the cart and places the order once the shopper approves it. Then it tracks the order. Amazon, Walmart, Target, Best Buy, Shopify stores and millions more, plus food delivery, restaurant tables and flights, all through one integration.

opencommerce is built by [Agentcard](https://agentcard.com).

[Website](https://opencommerce.sh) · [Docs](https://docs.agentcard.com/commerce-sdk/quickstart) · [Live demo](https://chat.opencommerce.sh) · [Pricing](https://opencommerce.sh/#pricing) · [Store monitoring](https://opencommerce.sh/#monitoring)

> This repository holds no code. It is the front page for opencommerce on GitHub: what it is, how to start, and where everything lives.

## Three ways to use it

| You are | Use | Where |
|---|---|---|
| Building an agent in TypeScript | **opencommerce SDK** | `npm install @agent-cards/commerce-sdk` |
| Building an agent in any language, or one that speaks MCP | **opencommerce MCP server for companies** | `https://mcp.opencommerce.sh/mcp`, with your company credentials |
| A person who wants shopping in your own assistant | **opencommerce MCP server for people** | `https://shop.opencommerce.sh/mcp`, free, sign in with your email |

## Start in one command

```bash
npx agent-cards init
```

Run it in your app's folder (Node 22 or later). No invite needed. It creates your Agentcard account, installs the SDK, puts your credentials in your env file and wires the buy tool into your code. In an empty folder it sets up the [example app](https://github.com/tiny-agent-company/commerce-sdk-example), a chat in your terminal that buys.

`init` writes production credentials, which place real orders. Test in the sandbox first:

```bash
npx agent-cards credentials --mode sandbox
```

Put the two lines it prints in place of the production ones. The sandbox runs the whole purchase against real stores and stops before payment, so nothing is ordered and nobody is charged.

## The opencommerce SDK

```ts
import { AgentcardClient, buyTool } from '@agent-cards/commerce-sdk';

const agentcard = new AgentcardClient({
  clientId: process.env.AGENTCARD_CLIENT_ID ?? '',
  clientSecret: process.env.AGENTCARD_CLIENT_SECRET ?? '',
});

// One buy tool per shopper, named by your own id for them.
const buy = buyTool({ agentcard, externalUserId: shopperId });

// Hear about saved cards, placed orders and deliveries, ready to post into the shopper's chat.
agentcard.listen({ onMessage: (shopperId, message) => postToChat(shopperId, message.text) });
```

Pass the tool to your model as it is. It works with the Anthropic SDK, the Vercel AI SDK, the OpenAI SDK, OpenRouter and any API that takes OpenAI's tool format. The package has no dependencies and runs on Node 18 or later.

[SDK quickstart](https://docs.agentcard.com/commerce-sdk/quickstart) · [npm](https://www.npmjs.com/package/@agent-cards/commerce-sdk)

## The MCP server for companies

Point your agent at one URL and it can search stores, build carts, get each shopper's approval and place orders. No SDK to install, and no model runs on our side.

```bash
claude mcp add --transport http opencommerce https://mcp.opencommerce.sh/mcp \
  --header "Authorization: Bearer $AGENTCARD_CLIENT_ID:$AGENTCARD_CLIENT_SECRET"
```

Streamable HTTP, credentials on every request. Sandbox and production use the same URL; the credentials decide which.

[Connect to the MCP server](https://docs.agentcard.com/commerce-mcp)

## The MCP server for people

Add opencommerce to the assistant you already use, such as Muse or Grok, with one setup message from [try.opencommerce.sh](https://try.opencommerce.sh). Ask for what you need, and it searches millions of stores for the best price in seconds. Nothing is bought until you approve it with a passkey or Face ID. Free.

Endpoint: `https://shop.opencommerce.sh/mcp`

[Use opencommerce in your own assistant](https://docs.agentcard.com/opencommerce/assistants/overview)

## How a purchase works

1. The shopper asks for something in plain words.
2. opencommerce searches the stores and shows the best matches, with prices.
3. The shopper picks one, and opencommerce builds the cart at that store with tax and shipping.
4. The shopper approves the exact total with a passkey or Face ID. Every approval covers one store and one total.
5. opencommerce places the order and tells your agent when it is placed, shipped and delivered.

The shopper's card lives in the [Agentcard Vault](https://agentcard.com/vault). Your agent never sees the card number.

## Pricing

1% of each completed order. Enterprise plans add API access. See [opencommerce.sh/#pricing](https://opencommerce.sh/#pricing).

## Examples

- [commerce-sdk-example](https://github.com/tiny-agent-company/commerce-sdk-example): a terminal chat that buys from real stores
- [commerce-sdk-eve-example](https://github.com/tiny-agent-company/commerce-sdk-eve-example): the same as an eve agent
- [chat.opencommerce.sh](https://chat.opencommerce.sh): a live shopping chat built on the SDK

## Links

- Website: [opencommerce.sh](https://opencommerce.sh)
- Docs: [docs.agentcard.com](https://docs.agentcard.com/commerce-sdk/quickstart)
- For agents: [opencommerce.sh/llms.txt](https://opencommerce.sh/llms.txt)
- Service status: [status.agentcard.com](https://status.agentcard.com)
- Talk to the team: [opencommerce.sh/get-started](https://opencommerce.sh/get-started)

opencommerce is a product by [Agentcard](https://agentcard.com).
