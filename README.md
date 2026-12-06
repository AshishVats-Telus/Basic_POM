# Playwright POM Framework (POC)

Playwright + TypeScript framework using the Page Object Model. Target app: https://the-internet.herokuapp.com (change via `BASE_URL`).

## Run

```bash
npm install
npx playwright install chromium
cp .env.example .env        # optional; defaults already work
npm test                    # all tests
npm run test:smoke          # only @smoke
npm run test:headed         # watch the browser
npm run test:ui             # Playwright UI mode (best for debugging)
npm run report              # open the HTML report
npm run typecheck
```

## Structure

```
playwright.config.ts   runner config: baseURL, retries, reporters, projects, artifacts
src/
  pages/               page objects: locators + user actions, NO assertions
    BasePage.ts        abstract base: path + open()
  data/testData.ts     test data kept out of specs
  utils/env.ts         .env loading and typed config
tests/                 specs: scenarios + assertions only
```

## Conventions

- Page objects expose `Locator`s and action methods; **assertions live in specs** so a page object stays reusable across positive and negative tests.
- Create page objects directly in specs (`new LoginPage(page)`), either per test or in a `beforeEach`. No fixtures needed at this size.
- Prefer user-facing locators (`getByRole`, `getByLabel`, `getByTestId`) over CSS/XPath. Fall back to CSS ids only when nothing better exists.
- Never use `waitForTimeout`; rely on auto-waiting and web-first assertions (`await expect(locator)...`).
- Tag tests with `@smoke` in the title and filter with `--grep`.

## Adding a page

1. Create `src/pages/FooPage.ts` extending `BasePage` (set `path`, define locators in the constructor, add actions).
2. Use it in a spec: `const fooPage = new FooPage(page);`.

## Enhancement roadmap (suggested order, each step teaches something)

0. **Custom fixtures** (when the suite grows): `test.extend` in `src/fixtures/` to inject page objects and shared state, removing per-test `new XPage(page)` boilerplate.
1. **Reuse login via storageState**: a `setup` project logs in once and saves `.auth/user.json`; other projects depend on it.
2. **Cross-browser + mobile projects**: uncomment firefox/webkit in the config, add `devices['Pixel 7']`.
3. **API layer** (`src/api/`): use `request` fixture for test setup/teardown and API tests; mix API setup with UI verification.
4. **Component objects**: extract repeated pieces (header, flash message) into small classes composed into pages.
5. **Data-driven tests**: loop over arrays/JSON/CSV to generate tests; generate data with `@faker-js/faker`.
6. **Visual testing**: `expect(page).toHaveScreenshot()`.
7. **Accessibility**: `@axe-core/playwright` checks per page.
8. **Reporting**: Allure or `blob` + merged reports for sharded runs.
9. **CI**: GitHub Actions / Azure DevOps pipeline with sharding, artifact upload, trace on retry.
10. **Quality gates**: ESLint (`eslint-plugin-playwright`), Prettier, Husky pre-commit with `typecheck`.
11. **Multi-environment config**: `.env.dev` / `.env.qa` selected by `TEST_ENV`.
12. **Network mocking**: `page.route()` to stub failures and edge cases.

## Gotchas learned while building this

- `toHaveText` passes on hidden elements. Assert `toBeVisible()` first when waiting for something to appear.
- Default `expect` timeout is 5s; set a per-assertion `timeout` for legitimately slow UI.
