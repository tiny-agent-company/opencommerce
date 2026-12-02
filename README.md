<div align="center">

<a href="https://opencommerce.sh/?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.png">
    <img alt="opencommerce, product by Agentcard. OpenRouter for commerce: one endpoint, millions of online stores." src=".github/assets/banner-light.png" width="100%">
  </picture>
</a>

<br>

**Let your app or agent buy anything online.**<br>
Search millions of stores and check out with one buy tool.

<br>

[Website](https://opencommerce.sh/?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme) &nbsp;·&nbsp; [Docs](https://docs.agentcard.com/commerce-sdk/quickstart?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme) &nbsp;·&nbsp; [Live demo](https://chat.opencommerce.sh/?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme) &nbsp;·&nbsp; [Monitoring](https://opencommerce.sh/?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme#monitoring) &nbsp;·&nbsp; [Pricing](https://opencommerce.sh/?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme#pricing) &nbsp;·&nbsp; [FAQ](https://opencommerce.sh/faq?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme)

[![npm](https://img.shields.io/npm/v/@agent-cards/commerce-sdk?label=%40agent-cards%2Fcommerce-sdk&color=2e3ae8&labelColor=171818)](https://www.npmjs.com/package/@agent-cards/commerce-sdk)
[![MCP](https://img.shields.io/badge/MCP-mcp.opencommerce.sh-2e3ae8?labelColor=171818)](https://docs.agentcard.com/commerce-mcp?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme)
[![Product by Agentcard](https://img.shields.io/badge/product%20by-Agentcard-2e3ae8?labelColor=171818)](https://agentcard.com/?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme)

</div>

<br>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/hero-dark.webp">
    <img alt="Sped up. On the left, agent.ts gives the buy tool to a model in a few lines. On the right, the opencommerce chat finds the Adidas Samba OG at adidas.com for $110.00, the shopper picks it, and it lands in the cart while the agent asks where to deliver it." src=".github/assets/hero-light.webp" width="100%">
  </picture>
</p>

<br>

<table>
<tr>
<td width="33%" valign="top">

### Millions of online stores
One endpoint, no merchant integrations, no browser needed.

</td>
<td width="33%" valign="top">

### Speed optimized
Search catalogues and make purchases in seconds.

</td>
<td width="33%" valign="top">

### Complete purchases
Check out with the wallet your shopper already uses.

</td>
</tr>
</table>

## Approved by your shopper, reported back to the chat

One link to approve, then every change to the order comes back ready to post.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/chat-dark.png">
    <img alt="A shopper asks their agent for the Adidas Samba OG in a size 10. The agent finds them at adidas.com for $110.00, the shopper approves with Agentcard, and the order is placed." src=".github/assets/chat-light.png" width="520">
  </picture>
</p>

## Start buying in minutes

Install the buy tool and your agent can check out at millions of stores.

```bash
npx agent-cards@latest init
```

## Integrate opencommerce anywhere

<details open>
<summary><b>Agent tool</b></summary>

<br>

```ts
import { AgentcardClient, buyTool } from "@agent-cards/commerce-sdk";

const agentcard = new AgentcardClient({ clientId, clientSecret });
const buy = buyTool({
  agentcard,
  externalUserId: shopper.id,
  sendLink: (link) => sendToShopper(shopper.id, link),
});

// Give `buy` to your model as a tool.
```

[Quickstart →](https://docs.agentcard.com/commerce-sdk/quickstart?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme)

</details>

<details open>
<summary><b>MCP</b></summary>

<br>

```
Server: https://mcp.opencommerce.sh/mcp (Streamable HTTP)
Header: Authorization: Bearer $AGENTCARD_CLIENT_ID:$AGENTCARD_CLIENT_SECRET
```

[Connect to the MCP server →](https://docs.agentcard.com/commerce-mcp?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme)

</details>

<details open>
<summary><b>API</b></summary>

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
  headers: {
    Authorization: `Bearer ${access_token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ external_user_id: "user_42", ask: "two packs of AA batteries from Amazon" }),
}).then((res) => res.json());
```

[Purchase API →](https://docs.agentcard.com/purchase-api/http?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme)

</details>

## Merchant monitoring

We test the purchase flow at each monitored store, from search to checkout.

[Open monitoring →](https://opencommerce.sh/?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme#monitoring)

## Shopping for yourself?

[Add opencommerce to your own assistant →](https://try.opencommerce.sh/?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme)

<br>

<div align="center">

<sub>PRODUCT BY</sub>

<a href="https://agentcard.com/?utm_source=github&utm_medium=directory&utm_campaign=dev-directories&utm_content=opencommerce-readme">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/agentcard-dark.svg">
    <img alt="Agentcard" src=".github/assets/agentcard-light.svg" width="160">
  </picture>
</a>

<sub>We want agents to buy anything online that you can buy as a human.</sub>

</div>
