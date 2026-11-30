import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, mkdir, writeFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { chromium } from "playwright-core";

const storageKey = "floresce-conquista-academico:v1";
const root = resolve("dist/floresce-conquista-academico/browser");
const outputs = resolve("outputs");
const checks = [];
const errors = [];
const externalRequests = [];
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
};
await stat(resolve(root, "index.html")).catch(() => {
  throw new Error("Execute npm run build antes de npm test.");
});
await mkdir(outputs, { recursive: true });
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    let file = resolve(root, "." + decodeURIComponent(url.pathname));
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(403).end();
      return;
    }
    if (!extname(file)) file = resolve(root, "index.html");
    const body = await readFile(file);
    res.writeHead(200, {
      "Content-Type": mime[extname(file)] || "application/octet-stream",
    });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const base = `http://127.0.0.1:${server.address().port}`;
const executablePath =
  process.env.CHROME_PATH ||
  "C:/Program Files/Google/Chrome/Application/chrome.exe";
const profile = resolve(outputs, "browser-profile-" + Date.now());
let context;
async function openBrowser() {
  context = await chromium.launchPersistentContext(profile, {
    executablePath,
    headless: true,
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
    locale: "pt-BR",
    timezoneId: "America/Sao_Paulo",
  });
  context.on("page", listen);
  return context.pages()[0] || (await context.newPage());
}
function listen(page) {
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (req) => {
    if (!req.url().startsWith(base) && !req.url().startsWith("data:"))
      externalRequests.push(req.url());
  });
}
async function visible(page, testId, value) {
  await page
    .getByTestId(testId)
    .filter({ hasText: String(value) })
    .waitFor();
  assert.equal(
    (await page.getByTestId(testId).textContent()).trim(),
    String(value),
  );
}
async function add(
  page,
  especieId,
  localizacao,
  status = "planejado",
  data = "2025-11-10",
  observacao = "",
) {
  await page
    .getByRole("button", { name: "Cadastrar plantio", exact: true })
    .click();
  await page.getByLabel("Espécie", { exact: false }).selectOption(especieId);
  await page.getByLabel("Localização", { exact: false }).fill(localizacao);
  await page.getByLabel("Data", { exact: false }).fill(data);
  await page.getByLabel("Situação", { exact: false }).selectOption(status);
  await page.getByLabel("Observação", { exact: false }).fill(observacao);
  await page
    .getByRole("button", { name: "Salvar plantio", exact: true })
    .click();
  await page.locator("dialog").waitFor({ state: "hidden" });
}
async function setStorage(page, raw) {
  await page.evaluate(
    ([key, raw]) => localStorage.setItem(key, raw),
    [storageKey, raw],
  );
  await page.reload();
  await page.getByRole("heading", { name: "Meus plantios." }).waitFor();
}
async function assertLayout(page) {
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    `Sem overflow em ${page.viewportSize().width}px`,
  );
  assert.deepEqual(
    await page
      .locator("img")
      .evaluateAll((imgs) =>
        imgs
          .filter((i) => !i.complete || i.naturalWidth === 0)
          .map((i) => i.src),
      ),
    [],
    "Imagens carregadas",
  );
}

try {
  let page = await openBrowser();
  listen(page);
  await page.goto(base);
  await page.waitForURL("**/plantios");
  await visible(page, "total", 3);
  await visible(page, "realizados", 3);
  await visible(page, "planejados", 0);
  await visible(page, "especies", 3);
  assert.equal(await page.locator(".example-tag").count(), 3);
  const initialExamples = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)),
    storageKey,
  );
  assert.equal(
    initialExamples.plantios.find((p) => p.especieId === "ipe-roxo").data,
    "2026-11-14",
  );
  await page
    .locator("img")
    .evaluateAll((imgs) => Promise.all(imgs.map((img) => img.decode())));
  await page.screenshot({
    path: resolve(outputs, "exemplos-1440.png"),
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 1000 });
  await assertLayout(page);
  await page.screenshot({
    path: resolve(outputs, "exemplos-390.png"),
    fullPage: true,
  });
  await page
    .getByRole("link", { name: "Impacto ambiental", exact: true })
    .click();
  await visible(page, "impacto-realizados", 3);
  await visible(page, "impacto-especies", 3);
  await visible(page, "meta-percentual", "30%");
  await visible(page, "impacto-percentual", "100%");
  assert.ok(
    (await page.locator(".local-note").textContent()).includes("3 exemplos"),
  );
  await page.screenshot({
    path: resolve(outputs, "impacto-exemplos-390.png"),
    fullPage: true,
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({
    path: resolve(outputs, "impacto-exemplos-1440.png"),
    fullPage: true,
  });
  await page.goto(`${base}/plantios`);
  await page.reload();
  await visible(page, "total", 3);
  const custom = {
    id: "registro-anterior",
    especieId: "oiti",
    localizacao: "Meu jardim anterior",
    data: "2025-11-10",
    observacao: "Preservar",
    status: "planejado",
  };
  await setStorage(
    page,
    JSON.stringify({ versao: 1, plantios: [custom], meta: 6 }),
  );
  await visible(page, "total", 4);
  await visible(page, "especies", 4);
  const migrated = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)),
    storageKey,
  );
  assert.equal(migrated.meta, 6);
  assert.equal(migrated.exemplosInicializados, true);
  assert.deepEqual(
    migrated.plantios.find((p) => p.id === custom.id),
    custom,
  );
  await page.reload();
  await visible(page, "total", 4);
  for (const name of ["Ipê-roxo", "Ipê-amarelo", "Jacarandá-mimoso"]) {
    await page
      .locator("app-plantio-card")
      .filter({ hasText: name })
      .getByRole("button", { name: /^Remover / })
      .click();
  }
  await visible(page, "total", 1);
  await page.reload();
  await visible(page, "total", 1);
  assert.equal(await page.locator(".example-tag").count(), 0);
  checks.push(
    "Três exemplos reais identificados, impacto inicial, migração sem perda de registros/meta, ausência de duplicação e remoção definitiva dos exemplos",
  );
  await setStorage(
    page,
    JSON.stringify({
      versao: 1,
      plantios: [],
      meta: 10,
      exemplosInicializados: true,
    }),
  );
  for (const id of ["total", "realizados", "planejados", "especies"])
    await visible(page, id, 0);
  assert.equal(await page.locator("app-plantio-card").count(), 0);
  await page.screenshot({
    path: resolve(outputs, "plantios-vazio-desktop.png"),
    fullPage: true,
  });
  await page
    .getByRole("link", { name: "Impacto ambiental", exact: true })
    .click();
  await visible(page, "impacto-realizados", 0);
  await visible(page, "impacto-especies", 0);
  await visible(page, "impacto-percentual", "0%");
  assert.equal(await page.locator("progress").getAttribute("value"), "0");
  await page
    .getByRole("link", { name: "Meus plantios", exact: true })
    .first()
    .click();
  await page
    .getByRole("button", { name: "Cadastrar plantio", exact: true })
    .click();
  const dialog = page.locator("dialog");
  assert.deepEqual(
    await page.locator("#especie option:not([disabled])").allTextContents(),
    [
      "Jacarandá-mimoso",
      "Ipê-amarelo",
      "Ipê-roxo",
      "Ipê-branco",
      "Quaresmeira",
      "Oiti",
      "Sibipiruna",
      "Pau-brasil",
      "Manacá-da-serra",
      "Pata-de-vaca",
    ],
  );
  await page.getByRole("button", { name: "Salvar plantio" }).click();
  assert.equal(await dialog.isVisible(), true);
  await visible(page, "total", 0);
  await page
    .getByLabel("Espécie", { exact: false })
    .selectOption("ipe-amarelo");
  await page.getByLabel("Localização", { exact: false }).fill("   ");
  await page.getByRole("button", { name: "Salvar plantio" }).click();
  assert.equal(await dialog.isVisible(), true);
  await page.getByLabel("Localização", { exact: false }).fill("Teste de data");
  await page.getByLabel("Data", { exact: false }).fill("2099-12-01");
  await page.getByLabel("Situação", { exact: false }).selectOption("realizado");
  await page.getByRole("button", { name: "Salvar plantio" }).click();
  assert.equal(await dialog.isVisible(), true);
  await visible(page, "total", 0);
  await page.keyboard.press("Escape");
  assert.equal(await dialog.isVisible(), false);
  for (const role of ["plantios", "impacto"]) {
    await page.goto(`${base}/${role}`);
    assert.ok((await page.title()).includes("Floresce Conquista"));
  }
  await page.goto(`${base}/plantios`);
  checks.push(
    "Estado vazio, redirecionamento inicial, navegação, rotas diretas e validação do formulário",
  );

  const injection = '<img src=x onerror="window.injetado=true">';
  await add(
    page,
    "jacaranda-mimoso",
    "Praça de teste",
    "planejado",
    "2099-11-30",
    injection,
  );
  await add(page, "ipe-amarelo", "Quintal de teste", "realizado");
  await add(page, "ipe-amarelo", "Jardim de teste", "planejado");
  await visible(page, "total", 3);
  await visible(page, "realizados", 1);
  await visible(page, "planejados", 2);
  await visible(page, "especies", 2);
  assert.equal(await page.locator(".card-note").textContent(), injection);
  assert.equal(await page.evaluate(() => window.injetado), undefined);
  await page.getByRole("button", { name: "Planejados", exact: true }).click();
  await page.waitForFunction(
    () => document.querySelectorAll("app-plantio-card").length === 2,
  );
  assert.equal(await page.locator("app-plantio-card").count(), 2);
  await page.getByRole("button", { name: "Realizados", exact: true }).click();
  await page.waitForFunction(
    () => document.querySelectorAll("app-plantio-card").length === 1,
  );
  assert.equal(await page.locator("app-plantio-card").count(), 1);
  await page.getByRole("button", { name: "Todos", exact: true }).click();
  const jacaranda = page
    .locator("app-plantio-card")
    .filter({ hasText: "Jacarandá-mimoso" });
  await jacaranda.getByRole("button", { name: "Concluir hoje" }).click();
  await visible(page, "realizados", 2);
  await visible(page, "planejados", 1);
  assert.ok((await jacaranda.textContent()).includes("Realizado"));
  const saved = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)),
    storageKey,
  );
  assert.equal(
    saved.plantios.find((p) => p.especieId === "jacaranda-mimoso").data,
    "2099-11-30",
  );
  assert.match(
    saved.plantios.find((p) => p.especieId === "jacaranda-mimoso")
      .dataConclusao,
    /^\d{4}-\d{2}-\d{2}$/,
  );
  checks.push(
    "Cadastro, filtros, input/output, conclusão com data real, deduplicação de espécies e texto seguro",
  );

  await page.reload();
  await visible(page, "total", 3);
  await visible(page, "realizados", 2);
  await page
    .getByRole("link", { name: "Impacto ambiental", exact: true })
    .click();
  await visible(page, "impacto-realizados", 2);
  await visible(page, "impacto-especies", 2);
  await visible(page, "impacto-percentual", "67%");
  await page.getByLabel("Minha meta de arborização").fill("4");
  await page.getByRole("button", { name: "Salvar meta" }).click();
  await visible(page, "meta-percentual", "50%");
  assert.equal(await page.locator("progress").getAttribute("value"), "50");
  await page.getByLabel("Minha meta de arborização").fill("0");
  await page.getByRole("button", { name: "Salvar meta" }).click();
  await visible(page, "meta-percentual", "50%");
  await page.getByLabel("Minha meta de arborização").fill("1.5");
  await page.getByRole("button", { name: "Salvar meta" }).click();
  await visible(page, "meta-percentual", "50%");
  await page.getByLabel("Minha meta de arborização").fill("1");
  await page.getByRole("button", { name: "Salvar meta" }).click();
  await visible(page, "meta-percentual", "100%");
  assert.equal(await page.locator("progress").getAttribute("value"), "100");
  await page.getByLabel("Minha meta de arborização").fill("4");
  await page.getByRole("button", { name: "Salvar meta" }).click();
  await page.reload();
  await visible(page, "meta-percentual", "50%");
  assert.equal(
    await page.getByLabel("Minha meta de arborização").inputValue(),
    "4",
  );
  await page.close();
  page = await context.newPage();
  await page.goto(`${base}/plantios`);
  await visible(page, "total", 3);
  await context.close();
  page = await openBrowser();
  listen(page);
  await page.goto(`${base}/impacto`);
  await visible(page, "meta-percentual", "50%");
  await visible(page, "impacto-realizados", 2);
  checks.push(
    "Persistência após reload, fechar aba e reiniciar navegador; meta, progresso limitado a 100% e indicadores reativos",
  );

  await page.goto(`${base}/plantios`);
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.evaluate(() => document.fonts.ready);
    await page
      .locator("img")
      .evaluateAll((imgs) => Promise.all(imgs.map((i) => i.decode())));
    await assertLayout(page);
    if ([390, 1440].includes(width)) {
      await page.screenshot({
        path: resolve(outputs, `plantios-${width}.png`),
        fullPage: true,
      });
      await page
        .getByRole("button", { name: "Cadastrar plantio", exact: true })
        .click();
      await assertLayout(page);
      for (let i = 0; i < 15; i++) {
        await page.keyboard.press("Tab");
        assert.equal(
          await page.evaluate(() =>
            document.querySelector("dialog").contains(document.activeElement),
          ),
          true,
        );
      }
      await page.screenshot({
        path: resolve(outputs, `formulario-${width}.png`),
        fullPage: true,
      });
      await page.keyboard.press("Escape");
      assert.equal(
        await page
          .getByRole("button", { name: "Cadastrar plantio", exact: true })
          .evaluate((el) => el === document.activeElement),
        true,
      );
    }
    await page
      .getByRole("link", { name: "Impacto ambiental", exact: true })
      .click();
    await page
      .locator("img")
      .evaluateAll((imgs) => Promise.all(imgs.map((i) => i.decode())));
    await assertLayout(page);
    if ([390, 1440].includes(width))
      await page.screenshot({
        path: resolve(outputs, `impacto-${width}.png`),
        fullPage: true,
      });
    await page
      .getByRole("link", { name: "Meus plantios", exact: true })
      .first()
      .click();
  }
  checks.push(
    "Responsividade em 320/390/768/1024/1440/1920 px; imagens, teclado, foco contido no modal, Escape e restauração do foco",
  );

  await page
    .getByRole("button", {
      name: "Remover Ipê-amarelo em Jardim de teste",
      exact: true,
    })
    .click();
  await visible(page, "total", 2);
  await visible(page, "planejados", 0);
  await visible(page, "especies", 2);
  await page
    .getByRole("button", {
      name: "Remover Ipê-amarelo em Quintal de teste",
      exact: true,
    })
    .click();
  await visible(page, "total", 1);
  await visible(page, "realizados", 1);
  await visible(page, "especies", 1);
  await page
    .getByRole("link", { name: "Impacto ambiental", exact: true })
    .click();
  await visible(page, "impacto-especies", 1);
  await visible(page, "impacto-percentual", "100%");
  await visible(page, "meta-percentual", "25%");
  await page.goto(`${base}/plantios`);
  await page
    .getByRole("button", {
      name: "Remover Jacarandá-mimoso em Praça de teste",
      exact: true,
    })
    .click();
  await page.reload();
  await visible(page, "total", 0);
  await page.getByRole("button", { name: "Planejados", exact: true }).click();
  assert.equal(await page.locator(".empty-state").isVisible(), true);
  checks.push(
    "Remoção persistida, indicadores recalculados, diversidade e estado vazio dos filtros",
  );

  for (const id of [
    "ipe-branco",
    "quaresmeira",
    "oiti",
    "sibipiruna",
    "pau-brasil",
    "manaca-da-serra",
    "pata-de-vaca",
  ]) {
    await add(page, id, "Jardim de teste de " + id);
  }
  await visible(page, "total", 7);
  await visible(page, "especies", 7);
  await page.reload();
  await visible(page, "planejados", 7);
  await page
    .getByRole("link", { name: "Impacto ambiental", exact: true })
    .click();
  await visible(page, "impacto-realizados", 0);
  await visible(page, "impacto-especies", 0);
  await page.goto(`${base}/plantios`);
  await setStorage(
    page,
    JSON.stringify({
      versao: 1,
      plantios: [],
      meta: 10,
      exemplosInicializados: true,
    }),
  );
  checks.push(
    "Dez espécies selecionáveis e cadastro/persistência das sete novas opções sem inflar os plantios realizados",
  );

  for (const raw of [
    "{invalido",
    "null",
    "[]",
    JSON.stringify({ versao: 99, plantios: [], meta: 10 }),
  ]) {
    await setStorage(page, raw);
    await visible(page, "total", 0);
    assert.ok(
      (await page.getByRole("alert").textContent()).includes(
        "Não foi possível ler",
      ),
    );
    assert.equal(
      await page.evaluate((key) => localStorage.getItem(key), storageKey),
      raw,
      "Não sobrescreve dados inválidos na leitura",
    );
  }
  const valid = {
    id: "valido",
    especieId: "ipe-roxo",
    localizacao: "Teste",
    data: "2025-11-10",
    observacao: "",
    status: "planejado",
  };
  const invalidRecords = [
    null,
    {},
    { ...valid, id: "data-invalida", data: "2025-02-30" },
    { ...valid, id: "especie-invalida", especieId: "inexistente" },
    { ...valid, id: "status-invalido", status: "ok" },
    { ...valid, id: "local-vazio", localizacao: " " },
    { ...valid, id: "futuro", data: "2099-12-01", status: "realizado" },
  ];
  await setStorage(
    page,
    JSON.stringify({
      versao: 1,
      plantios: [valid, valid, ...invalidRecords],
      meta: 0,
    }),
  );
  await visible(page, "total", 1);
  await visible(page, "especies", 1);
  assert.ok(
    (await page.getByRole("alert").textContent()).includes("Parte dos dados"),
  );
  await page
    .getByRole("link", { name: "Impacto ambiental", exact: true })
    .click();
  assert.equal(
    await page.getByLabel("Minha meta de arborização").inputValue(),
    "10",
  );
  await page.goto(`${base}/plantios`);
  await add(page, "jacaranda-mimoso", "Recuperação de dados");
  await page.getByRole("alert").waitFor({ state: "hidden" });
  assert.equal(await page.getByRole("alert").count(), 0);
  checks.push(
    "JSON inválido, versão desconhecida, datas inválidas, registros incompletos, duplicados e recuperação do armazenamento",
  );

  const denied = await context.newPage();
  await denied.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new DOMException("Bloqueado", "SecurityError");
    };
    Storage.prototype.setItem = () => {
      throw new DOMException("Sem espaço", "QuotaExceededError");
    };
  });
  await denied.goto(`${base}/plantios`);
  assert.ok(
    (await denied.getByRole("alert").textContent()).includes(
      "Não foi possível ler",
    ),
  );
  await add(denied, "ipe-amarelo", "Somente memória");
  await visible(denied, "total", 1);
  assert.ok(
    (await denied.getByRole("alert").textContent()).includes(
      "apenas nesta sessão",
    ),
  );
  await denied
    .getByRole("link", { name: "Impacto ambiental", exact: true })
    .click();
  assert.equal(await denied.getByRole("alert").isVisible(), true);
  await denied.reload();
  await visible(denied, "impacto-realizados", 0);
  await denied.close();
  checks.push(
    "Armazenamento bloqueado/sem espaço: aviso persistente, operação em memória e ausência de falsa confirmação de salvamento",
  );
  assert.deepEqual(errors, [], "Sem erros JavaScript");
  assert.deepEqual(externalRequests, [], "Sem chamadas externas durante o uso");
  await writeFile(
    resolve(outputs, "test-results.json"),
    JSON.stringify(
      {
        passed: true,
        checks,
        viewports: [320, 390, 768, 1024, 1440, 1920],
        errors,
        externalRequests,
      },
      null,
      2,
    ),
  );
  checks.forEach((check) => console.log("OK · " + check));
  console.log(
    `\n${checks.length} grupos aprovados. Capturas e resultados em outputs/.`,
  );
} finally {
  await context?.close();
  await new Promise((done) => server.close(done));
}
