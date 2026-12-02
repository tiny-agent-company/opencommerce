<div align="center">

<a href="https://opencommerce.sh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.png">
    <img alt="opencommerce, product by Agentcard. OpenRouter for commerce: one endpoint, every online store." src=".github/assets/banner-light.png" width="100%">
  </picture>
</a>

<br>

**Let your app or agent buy anything online.**<br>
Search millions of stores and check out with one buy tool.

<br>

[Website](https://opencommerce.sh) &nbsp;·&nbsp; [Docs](https://docs.agentcard.com/commerce-sdk/quickstart) &nbsp;·&nbsp; [Live demo](https://chat.opencommerce.sh) &nbsp;·&nbsp; [Monitoring](https://opencommerce.sh/#monitoring) &nbsp;·&nbsp; [Pricing](https://opencommerce.sh/#pricing) &nbsp;·&nbsp; [Status](https://status.agentcard.com)

[![npm](https://img.shields.io/npm/v/@agent-cards/commerce-sdk?label=%40agent-cards%2Fcommerce-sdk&color=2e3ae8&labelColor=171818)](https://www.npmjs.com/package/@agent-cards/commerce-sdk)
[![MCP](https://img.shields.io/badge/MCP-mcp.opencommerce.sh-2e3ae8?labelColor=171818)](https://docs.agentcard.com/commerce-mcp)
[![Product by Agentcard](https://img.shields.io/badge/product%20by-Agentcard-2e3ae8?labelColor=171818)](https://agentcard.com)

</div>

<br>

## Why opencommerce

<table>
<tr>
<td width="33%" valign="top">

### Millions of online stores
One endpoint, no merchant integrations, no browser to run. Amazon, Walmart, Target, Best Buy, the Home Depot, Shopify stores and millions more, plus food delivery, restaurant tables and flights.

</td>
<td width="33%" valign="top">

### Speed optimized
Search catalogues and make purchases in under 10 seconds. Ask for AA batteries and a USB-C cable, and the answer names both stores in about 9.

</td>
<td width="33%" valign="top">

### Complete purchases
Check out with the wallet your shopper already uses: the Agentcard Vault, Stripe Link or Shop. Every purchase waits for the shopper's approval.

</td>
</tr>
</table>

## Approved by your shopper, reported back to the chat

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/flow-dark.png">
  <img alt="A shopper asks their agent for Adidas Samba OG in size 10. The agent finds them at adidas.com for $110.00, the shopper approves with a passkey through Agentcard, and the order is placed. Beside it, the agent.ts code that wires the buy tool into the model." src=".github/assets/flow-light.png" width="100%">
</picture>

The shopper asks in plain words. opencommerce finds where to buy it, builds the cart with tax and shipping, and sends one link to approve the exact total with a passkey or Face ID. Then every change to the order, placed, shipped or delivered, comes back as a message ready to post into the chat. The card stays in the [Agentcard Vault](https://agentcard.com/vault), so your agent never sees the number.

## Start buying in minutes

```bash
npx agent-cards@latest init
```

Run it in your app's folder (Node 22 or later). No invite needed. `init` creates your Agentcard account, installs the SDK, writes your credentials to your env file and wires the buy tool into your code. In an empty folder it sets up the [example app](https://github.com/tiny-agent-company/commerce-sdk-example), a terminal chat that buys.

> [!TIP]
> `init` writes production credentials, which place real orders. Run `npx agent-cards credentials --mode sandbox` and swap in the two lines it prints. The sandbox runs every purchase against real stores and stops before payment, so nothing is ordered and nobody is charged.

## Integrate opencommerce anywhere

One integration for every agent, app and language.

<details open>
<summary><b>Agent tool</b>: the opencommerce SDK for TypeScript</summary>

<br>

```ts
import { AgentcardClient, buyTool } from "@agent-cards/commerce-sdk";
import { anthropic } from "@ai-sdk/anthropic";

const agentcard = new AgentcardClient({ clientId, clientSecret });
const buy = buyTool({
  agentcard,
  externalUserId: shopper.id,
  sendLink: (link) => sendToShopper(shopper.id, link),
});

const { text } = await generateText({
  model: anthropic("claude-opus-5-5"),
  tools: { buy },
  stopWhen: isStepCount(10),
  prompt: "two packs of AA batteries from Amazon",
});
```

Works with the Vercel AI SDK, the Anthropic SDK, the OpenAI SDK, OpenRouter and any API that takes OpenAI's tool format. No dependencies, Node 18 or later. Call `agentcard.listen()` once and Agentcard sends each order update to your server, with no webhook to host.

[SDK quickstart →](https://docs.agentcard.com/commerce-sdk/quickstart)

</details>

<details>
<summary><b>MCP</b>: one URL for any agent that speaks MCP</summary>

<br>

```bash
claude mcp add --transport http opencommerce https://mcp.opencommerce.sh/mcp \
  --header "Authorization: Bearer $AGENTCARD_CLIENT_ID:$AGENTCARD_CLIENT_SECRET"
```

Streamable HTTP, credentials on every request, no session. Sandbox and production share the URL; the credentials decide which. The server ships a shopping skill, `skill://agentcard-shopping/SKILL.md`, to use as your agent's system prompt.

[Connect to the MCP server →](https://docs.agentcard.com/commerce-mcp)

</details>

<details>
<summary><b>API</b>: plain HTTP from any language</summary>

<br>

```ts
const API = "https://api.agentcard.sh";

// 1. Trade your credentials for an access token
const { access_token } = await fetch(`${API}/api/v2/oauth/token`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    grant_type: "client_credentials",
    client_id: process.env.AGENTCARD_CLIENT_ID,
    client_secret: process.env.AGENTCARD_CLIENT_SECRET,
  }),
}).then((res) => res.json());

// 2. Send what the shopper asked for
const { reply, catalog, conversation_id } = await fetch(`${API}/buy`, {
  method: "POST",
  headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/json" },
  body: JSON.stringify({ external_user_id: "user_42", ask: "two packs of AA batteries from Amazon" }),
}).then((res) => res.json());
```

[Make your first purchase over HTTP →](https://docs.agentcard.com/purchase-api/http)

</details>

## Shopping for yourself?

Add opencommerce to the assistant you already use, such as Muse or Grok, with one setup message from [try.opencommerce.sh](https://try.opencommerce.sh). Ask for what you need and it searches millions of stores for the best price in seconds. Nothing is bought until you approve it. Free.

```
https://shop.opencommerce.sh/mcp
```

[Use opencommerce in your own assistant →](https://docs.agentcard.com/opencommerce/assistants/overview)

## Merchant monitoring

We test the purchase flow at each monitored store, from search to checkout, and publish the results: success rate, first response time and 45 days of history per store. [Open monitoring →](https://opencommerce.sh/#monitoring)

## Pricing

| | Standard | Enterprise |
|---|---|---|
| **For** | Agents buying for real, across every store and payment provider | Teams that need API access in addition to the tool |
| **Price** | 1% of each completed order | [Contact us](https://opencommerce.sh/get-started) |

## Resources

| | |
|---|---|
| Docs | [docs.agentcard.com](https://docs.agentcard.com/commerce-sdk/quickstart) |
| For coding agents | [opencommerce.sh/llms.txt](https://opencommerce.sh/llms.txt) |
| Example: terminal chat | [commerce-sdk-example](https://github.com/tiny-agent-company/commerce-sdk-example) |
| Example: eve agent | [commerce-sdk-eve-example](https://github.com/tiny-agent-company/commerce-sdk-eve-example) |
| Live demo | [chat.opencommerce.sh](https://chat.opencommerce.sh) |
| Service status | [status.agentcard.com](https://status.agentcard.com) |
| Talk to the team | [opencommerce.sh/get-started](https://opencommerce.sh/get-started) |

> [!NOTE]
> This repository is opencommerce's home on GitHub and holds no source code. The SDK ships on npm as [`@agent-cards/commerce-sdk`](https://www.npmjs.com/package/@agent-cards/commerce-sdk).

<br>

<div align="center">

<sub>PRODUCT BY</sub>

<a href="https://agentcard.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/agentcard-dark.svg">
    <img alt="Agentcard" src=".github/assets/agentcard-light.svg" width="160">
  </picture>
</a>

<sub>Agentcard lets AI agents buy anything online with their users' own cards.</sub>

</div>
