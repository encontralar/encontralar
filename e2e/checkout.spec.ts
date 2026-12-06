import { test, expect } from "@playwright/test";

test.describe("EncontraLar — e-commerce", () => {
  test("carrega a home e exibe produtos", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/EncontraLar/);
    await expect(page.getByRole("heading", { name: /Encontre o que procura/i })).toBeVisible();
    await expect(page.getByText("PlayStation 5 Slim")).toBeVisible();
    await expect(page.getByText("R$ 3.899,00")).toBeVisible();
  });

  test("página de produtos carrega com catálogo", async ({ page }) => {
    await page.goto("/produtos/");
    await expect(page.getByRole("heading", { name: /Produtos do sítio/i })).toBeVisible();
    await expect(page.getByText("12 produtos disponíveis")).toBeVisible();
    await expect(page.getByText("PlayStation 5 Slim")).toBeVisible();
  });

  test("filtro por categoria funciona", async ({ page }) => {
    await page.goto("/produtos/");
    await page.getByRole("button", { name: /Games/i }).click();
    await expect(page.getByText("PlayStation 5 Slim")).toBeVisible();
    await expect(page.getByText("iPhone 15 128 GB")).not.toBeVisible();
  });

  test("bottom nav mobile exibe itens principais", async ({ page }) => {
    await page.goto("/", { viewport: { width: 375, height: 812 } });
    await expect(page.getByRole("link", { name: /Início/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Produtos/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Sacola/i })).toBeVisible();
  });
});
