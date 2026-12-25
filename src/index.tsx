import { Hono } from "hono";
import { jsxRenderer } from "hono/jsx-renderer";
import { apps, type App } from "./apps";

function AppCard({ name, url, thumbnail, description, preview }: App) {
  return (
    <li>
      <a href={url}>
        {preview === "wordmark" ? (
          <div class="preview wordmark" aria-hidden="true">
            <img src={thumbnail} alt="" />{name}
          </div>
        ) : (
          <img class="preview" src={thumbnail} alt="" />
        )}
        <h2>{name}</h2>
        <p>{description}</p>
      </a>
    </li>
  );
}

const site = new Hono();
const title = "syumai Apps";
const description = `syumai が作ったアプリとゲームの一覧。${apps.map(app => app.name).join("、")}。`;

site.use(jsxRenderer(({ children }) => (
  <html lang="ja">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href="https://syumai.app/" />
      <link rel="icon" href="/syumai.png" />
      <link rel="stylesheet" href="/style.css" />
    </head>
    <body>
      <main>
        <header>
          <h1><img src="/syumai.png" width="48" height="48" alt="" />{title}</h1>
          <a class="profile" href="https://syum.ai/">syum.ai</a>
        </header>
        {children}
      </main>
    </body>
  </html>
)));

site.get("/", c => c.render(
  <ul>{apps.map(app => <AppCard key={app.url} {...app} />)}</ul>
));

export default site;
