import { serve } from "@hono/node-server";
import { app } from "./app.ts";

serve({ fetch: app.fetch, port: 3000 }, startmessage);
//const setting = { fetch: app.fetch, port: 3000 };
//serve(setting, startmessage);を短く書いたもの

// サーバーが起動したときに、アドレスを画面に表示する。
function startmessage(info: { port: number }) {
  console.log(`サーバーが起動しました: http://localhost:${info.port}`);
}
