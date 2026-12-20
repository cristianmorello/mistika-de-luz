import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/instagram", (route) =>
    route.fulfill({ json: { posts: [], source: "selection" } }),
  );
  await page.goto("/");
});

test("las novedades se actualizan desde la API y toleran imágenes vencidas", async ({
  page,
}) => {
  await page.route("**/api/instagram", (route) =>
    route.fulfill({
      json: {
        source: "instagram",
        posts: [
          {
            id: "live-1",
            caption: "Novedad de prueba del feed",
            permalink: "https://www.instagram.com/p/test/",
            image: "https://example.com/expired-photo.jpg",
          },
        ],
      },
    }),
  );
  await page.route("https://example.com/expired-photo.jpg", (route) =>
    route.fulfill({ status: 404, body: "" }),
  );
  await page.reload();
  await page.locator("#novedades").scrollIntoViewIfNeeded();
  await expect(page.locator(".instagram-card")).toHaveCount(1);
  await expect(page.locator(".instagram-card")).toContainText(
    "Novedad de prueba del feed",
  );
  await expect(page.locator(".instagram-card img")).toHaveAttribute(
    "src",
    "/images/instagram-fallback.svg",
  );
});

test("la colección filtra, consulta y conserva favoritos", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Detalles que",
  );
  await page.getByRole("button", { name: "Perfumes", exact: true }).click();
  await expect(page.locator(".product-card")).toHaveCount(2);
  await page
    .getByRole("button", { name: "Ver Una fragancia para vos", exact: true })
    .click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("link", { name: "Consultar por WhatsApp" }),
  ).toHaveAttribute("href", /wa\.me\/5492976215391/);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await page
    .getByRole("button", {
      name: "Guardar Una fragancia para vos en favoritos",
    })
    .click();
  await page.reload();
  await page.getByRole("button", { name: "Mostrar mis favoritos" }).click();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Mostrar mis favoritos" }).click();
  await page.getByRole("searchbox").fill("un-producto-inexistente");
  await expect(page.getByText("Probemos con otra búsqueda.")).toBeVisible();
  await page.getByRole("button", { name: "Ver toda la colección" }).click();
  await expect(page.locator(".product-card")).toHaveCount(6);
});

test("navegación, imágenes, preguntas y contenido real", async ({
  page,
}, testInfo) => {
  const images = page.locator("img");
  await page.locator("#como-comprar").scrollIntoViewIfNeeded();
  await expect(
    page.getByRole("link", { name: "Facebook", exact: true }),
  ).toHaveAttribute("href", "https://www.facebook.com/mistika.tienda54");
  await page
    .getByText("¿Cómo puedo visitar el showroom?", { exact: true })
    .click();
  await expect(page.locator("details[open]")).toContainText(
    "Atendemos con cita previa",
  );
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (element) =>
            (element as HTMLImageElement).complete &&
            (element as HTMLImageElement).naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Abrir menú" }).click();
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Novedades" })
      .click();
    await expect(
      page.getByRole("button", { name: "Abrir menú" }),
    ).toHaveAttribute("aria-expanded", "false");
  }
  await page.evaluate(() => scrollTo(0, 0));
  await page.screenshot({
    path: `tmp/screenshots/${testInfo.project.name}.png`,
    fullPage: true,
  });
});
