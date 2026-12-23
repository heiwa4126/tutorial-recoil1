import { expect, test } from "@playwright/test";

test("renders and manages a todo in the production preview", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Recoil Example" })).toBeVisible();
  await expect(page.getByText("Total items: 0")).toBeVisible();

  await page.getByRole("textbox").first().fill("Test task");
  await page.getByRole("button", { name: "Add" }).click();
  await expect(page.getByText("Total items: 1")).toBeVisible();
  await expect(page.getByText("Text not completed: Test task")).toBeVisible();

  await page.getByRole("checkbox").check();
  await expect(page.getByText("Items completed: 1")).toBeVisible();
  await expect(page.getByText("Percent completed: 100")).toBeVisible();

  await page.getByRole("button", { name: "X" }).click();
  await expect(page.getByText("Total items: 0")).toBeVisible();
  await expect(page.getByRole("checkbox")).toHaveCount(0);
  expect(errors).toEqual([]);
});
