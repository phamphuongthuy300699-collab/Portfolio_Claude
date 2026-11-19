import { test, expect } from "@playwright/test";

test("contact topic and template match the URL before JavaScript runs", async ({
  request,
}) => {
  const cases = [
    ["training", /обучение по ИИ/, "Обучение команды"],
    ["speaking", /Приглашаем выступить/, "Выступление"],
    [
      "development&project=edcrm",
      /CRM для образовательных центров/,
      "Разработка",
    ],
  ] as const;
  for (const [query, template, label] of cases) {
    const html = await (await request.get(`/contact?type=${query}`)).text();
    const area = html.match(/<textarea[^>]*>([\s\S]*?)<\/textarea>/)?.[1] ?? "";
    expect(area).toMatch(template);
    expect(html).toMatch(
      new RegExp(
        `<label class="selected">[^<]*<input[^>]*checked[^>]*>${label}`,
      ),
    );
  }
  const unknown = await (
    await request.get("/contact?type=https://evil.test&project=x")
  ).text();
  expect(unknown).not.toContain("evil.test</textarea>");
});

for (const width of [360, 1440])
  test(`home names both skills and shows three entries in the first screen at ${width}px`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const hero = page.locator("#about");
    await expect(page.locator("h1")).toHaveText(
      "Разрабатываю сервисы для бизнеса и обучаю команды применять ИИ.",
    );
    for (const [name, href] of [
      ["Посмотреть проекты", "/cases"],
      ["Подобрать обучение", "/training"],
      ["Пригласить на выступление", "/speaking"],
    ]) {
      const link = hero.getByRole("link", { name, exact: true });
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toBeInViewport();
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });

test("every direction is an ordinary link without touching the 3D desk", async ({
  page,
}) => {
  await page.goto("/");
  const routes = page.getByRole("list", { name: "Перейти к направлению" });
  for (const href of ["/solutions", "/training", "/speaking"])
    await expect(routes.locator(`a[href="${href}"]`)).toHaveCount(1);
  await routes.locator('a[href="/training"]').focus();
  await expect(routes.locator('a[href="/training"]')).toBeFocused();
});

test("speaking proof states the verified event facts", async ({ page }) => {
  await page.goto("/speaking");
  await expect(page.getByText("11:20–12:00 · 40 минут")).toBeVisible();
  await expect(page.getByText(/«Казаки России»/).first()).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Пригласить на мероприятие" }),
  ).toHaveAttribute("href", "/contact?type=speaking");
});
