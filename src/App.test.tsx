import { renderToString } from "react-dom/server";
import { RecoilRoot } from "recoil";
import { expect, it } from "vite-plus/test";
import App from "./App";

it("renders the todo list with Recoil", () => {
  const html = renderToString(
    <RecoilRoot>
      <App />
    </RecoilRoot>,
  );

  expect(html).toContain("Recoil Example");
  expect(html).toContain("Total items:");
  expect(html).toContain("Filter:");
});
