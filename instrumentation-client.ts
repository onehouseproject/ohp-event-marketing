import { initBotId } from "botid/client/core";

// Vercel BotID: the giveaway entry and signup routes check the challenge it attaches to these requests.
initBotId({
  protect: [
    { path: "/nye/giveaway/entry", method: "POST" },
    { path: "/nye/partners/signup", method: "POST" },
    { path: "/nye/sales/signup", method: "POST" },
  ],
});
