import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
export { pages } from "./site/meta";
export { SITE } from "./site/links";

export const render = (path: string) =>
  renderToString(<App router={(children) => <StaticRouter location={path}>{children}</StaticRouter>} />);
