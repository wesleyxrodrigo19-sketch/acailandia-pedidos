import { mkdir, readFile, writeFile, rm, readdir, cp } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outputDir = process.argv[2] ? path.resolve(root, process.argv[2]) : path.join(root, "dist");
const [template, html, css, cashierUiFixesCss, client, cashierPayment, cashRegister, adminFastNavigation, whatsappPix, whatsappPixCss, recovery, recoveryCss, adminOperations, adminOperationsCss, adminDashboard, adminDashboardCss, promotions, promotionsCss, cartFlow, cartFlowCss, cartResilience, cartResilienceCss, orderSound, orderSoundCss, paymentCopy, integrations, integrationsCss, selfServiceConfirm, selfServiceConfirmCss, acaiBuilder, acaiBuilderCss, primeOps, primeOpsCss, operationalFixes, operationalFixesCss, complementManagement, complementManagementCss, productFlavors, productFlavorsCss, fiscalIntegration, fiscalIntegrationCss, tableOperations, rvOrdersBoard, rvOrdersBoardCss, printInstaller] = await Promise.all([
  readFile(path.join(root, "src", "worker-template.js"), "utf8"),
  readFile(path.join(root, "src", "app.html"), "utf8"),
  readFile(path.join(root, "src", "styles.css"), "utf8"),
  readFile(path.join(root, "src", "cashier-ui-fixes.css"), "utf8"),
  readFile(path.join(root, "src", "app.js"), "utf8"),
  readFile(path.join(root, "src", "cashier-payment.js"), "utf8"),
  readFile(path.join(root, "src", "cash-register.js"), "utf8"),
  readFile(path.join(root, "src", "admin-fast-navigation.js"), "utf8"),
  readFile(path.join(root, "src", "whatsapp-pix.js"), "utf8"),
  readFile(path.join(root, "src", "whatsapp-pix.css"), "utf8"),
  readFile(path.join(root, "src", "customer-recovery.js"), "utf8"),
  readFile(path.join(root, "src", "customer-recovery.css"), "utf8"),
  readFile(path.join(root, "src", "admin-operations.js"), "utf8"),
  readFile(path.join(root, "src", "admin-operations.css"), "utf8"),
  readFile(path.join(root, "src", "admin-dashboard.js"), "utf8"),
  readFile(path.join(root, "src", "admin-dashboard.css"), "utf8"),
  readFile(path.join(root, "src", "promotions.js"), "utf8"),
  readFile(path.join(root, "src", "promotions.css"), "utf8"),
  readFile(path.join(root, "src", "customer-cart-flow.js"), "utf8"),
  readFile(path.join(root, "src", "customer-cart-flow.css"), "utf8"),
  readFile(path.join(root, "src", "customer-cart-resilience.js"), "utf8"),
  readFile(path.join(root, "src", "customer-cart-resilience.css"), "utf8"),
  readFile(path.join(root, "src", "admin-order-sound.js"), "utf8"),
  readFile(path.join(root, "src", "admin-order-sound.css"), "utf8"),
  readFile(path.join(root, "src", "payment-copy.js"), "utf8"),
  readFile(path.join(root, "src", "integrations.js"), "utf8"),
  readFile(path.join(root, "src", "integrations.css"), "utf8"),
  readFile(path.join(root, "src", "self-service-confirmation.js"), "utf8"),
  readFile(path.join(root, "src", "self-service-confirmation.css"), "utf8"),
  readFile(path.join(root, "src", "acai-builder.js"), "utf8"),
  readFile(path.join(root, "src", "acai-builder.css"), "utf8"),
  readFile(path.join(root, "src", "prime-operations-upgrade.js"), "utf8"),
  readFile(path.join(root, "src", "prime-operations-upgrade.css"), "utf8"),
  readFile(path.join(root, "src", "operational-request-fixes.js"), "utf8"),
  readFile(path.join(root, "src", "operational-request-fixes.css"), "utf8"),
  readFile(path.join(root, "src", "complement-management.js"), "utf8"),
  readFile(path.join(root, "src", "complement-management.css"), "utf8"),
  readFile(path.join(root, "src", "product-flavors.js"), "utf8"),
  readFile(path.join(root, "src", "product-flavors.css"), "utf8"),
  readFile(path.join(root, "src", "fiscal-integration.js"), "utf8"),
  readFile(path.join(root, "src", "fiscal-integration.css"), "utf8"),
  readFile(path.join(root, "src", "table-operations.js"), "utf8"),
  readFile(path.join(root, "src", "rv-orders-board.js"), "utf8"),
  readFile(path.join(root, "src", "rv-orders-board.css"), "utf8"),
  readFile(path.join(root, "src", "print-installer.js"), "utf8"),
]);

const thermalPrint = await readFile(path.join(root, "src", "thermal-print.js"), "utf8");
const flavorSearch = await readFile(path.join(root, "src", "flavor-search.js"), "utf8");
const cashierNeighborhoods = await readFile(path.join(root, "src", "cashier-neighborhoods.js"), "utf8");
const systemInvoice = await readFile(path.join(root, "src", "system-invoice.js"), "utf8");
const bridgeStart = template.indexOf("function bridgeScript(settings, siteOrigin) {");
const bridgeEnd = template.indexOf("\nasync function api(request, env, url) {", bridgeStart);
if (bridgeStart < 0 || bridgeEnd < 0) throw new Error("Could not locate the print bridge in the worker template.");
const templateWithThermalBridge = template.slice(0, bridgeStart) + thermalPrint.trim() + template.slice(bridgeEnd);

const mediaEntries = await readdir(path.join(root, "media"));
const media = Object.fromEntries(await Promise.all(mediaEntries.filter(name => /\.(svg|webp|png|jpe?g|zip)$/i.test(name)).map(async name => [
  name,
  (await readFile(path.join(root, "media", name))).toString("base64"),
])));

const output = templateWithThermalBridge
  .replace("__APP_HTML__", JSON.stringify(html))
  .replace("__APP_CSS__", JSON.stringify(`${css}\n${whatsappPixCss}\n${recoveryCss}\n${adminOperationsCss}\n${adminDashboardCss}\n${promotionsCss}\n${cartFlowCss}\n${cartResilienceCss}\n${orderSoundCss}\n${integrationsCss}\n${selfServiceConfirmCss}\n${cashierUiFixesCss}\n${acaiBuilderCss}\n${primeOpsCss}\n${operationalFixesCss}\n${complementManagementCss}\n${productFlavorsCss}\n${fiscalIntegrationCss}\n${rvOrdersBoardCss}`))
  .replace("__APP_JS__", JSON.stringify(`${client}\n${whatsappPix}\n${recovery}\n${adminOperations}\n${adminDashboard}\n${promotions}\n${cartFlow}\n${cartResilience}\n${orderSound}\n${paymentCopy}\n${integrations}\n${cashierPayment}\n${cashRegister}\n${adminFastNavigation}\n${acaiBuilder}\n${primeOps}\n${operationalFixes}\n${complementManagement}\n${productFlavors}\n${fiscalIntegration}\n${selfServiceConfirm}\n${tableOperations}\n${rvOrdersBoard}\n${printInstaller}\n${systemInvoice}\n${cashierNeighborhoods}\n${flavorSearch}`))
  .replace("__APP_MEDIA__", JSON.stringify(media));

await rm(outputDir, { recursive: true, force: true });
await mkdir(path.join(outputDir, "server"), { recursive: true });
await writeFile(path.join(outputDir, "server", "index.js"), output);
await mkdir(path.join(outputDir, ".openai"), { recursive: true });
await cp(path.join(root, ".openai", "hosting.json"), path.join(outputDir, ".openai", "hosting.json"));
await cp(path.join(root, "drizzle"), path.join(outputDir, ".openai", "drizzle"), { recursive: true });
console.log(`Built ${path.relative(root, path.join(outputDir, "server", "index.js"))}`);

