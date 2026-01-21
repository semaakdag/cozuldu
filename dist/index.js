// server/index.ts
import express2 from "express";
import cors from "cors";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
var MemStorage = class {
  latestPrices;
  constructor() {
    this.latestPrices = void 0;
  }
  async getLatestPrices() {
    return void 0;
  }
  async updatePrices(data) {
    this.latestPrices = data;
  }
};
var storage = new MemStorage();

// server/routes.ts
import axios from "axios";
import * as cheerio from "cheerio";
var GOLD_URL = "https://canlialtinfiyatlari.com/";
var CURRENCY_URL = "https://canlialtinfiyatlari.com/doviz";
var currencyTypeMap = {
  Dolar: { color: "bg-green-500" },
  Euro: { color: "bg-blue-500" },
  Pound: { color: "bg-indigo-500" },
  "\u0130svi\xE7re Frang\u0131": { color: "bg-red-600" },
  Riyal: { color: "bg-green-600" },
  "Bulgar Levas\u0131": { color: "bg-green-700" },
  Manat: { color: "bg-blue-600" },
  "Dirhem (BAE)": { color: "bg-yellow-800" },
  "Avustralya Dolar\u0131": { color: "bg-orange-700" },
  "Japon Yeni": { color: "bg-red-700" },
  "Kanada Dolar\u0131": { color: "bg-red-800" },
  "Norve\xE7 Kronu": { color: "bg-blue-700" },
  "\u0130sve\xE7 Kronu": { color: "bg-blue-800" },
  "Hong Kong Dolar\u0131": { color: "bg-pink-600" },
  "Danimarka Kronu": { color: "bg-pink-700" },
  Ruble: { color: "bg-purple-600" },
  "\xC7in Yuan\u0131": { color: "bg-red-900" },
  "Hindistan Rupisi": { color: "bg-orange-800" }
};
var updateCounter = 0;
async function scrapeGoldPrices() {
  try {
    updateCounter++;
    console.log(`[${updateCounter}] Alt\u0131n fiyatlar\u0131 \xE7ekiliyor...`);
    const response = await axios.get(GOLD_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      },
      timeout: 1e4
    });
    const $ = cheerio.load(response.data);
    const goldPrices = [];
    const goldTable = $("div#tab2 table");
    const tableToUse = goldTable.length > 0 ? goldTable : $("table").first();
    tableToUse.find("tr").each((rowIndex, row) => {
      if (rowIndex === 0) return;
      const $row = $(row);
      const cells = $row.find("td");
      if (cells.length >= 3) {
        let name = $(cells[0]).text().trim();
        name = name.replace(/\n/g, " ").replace(/\s+/g, " ").trim();
        let buyPrice = $(cells[1]).text().trim();
        let sellPrice = $(cells[2]).text().trim();
        buyPrice = buyPrice.split("\n")[0].trim();
        sellPrice = sellPrice.split("\n")[0].trim();
        let change = "0.00%";
        const sellHtml = $(cells[2]).html() || "";
        if (sellHtml.includes("<b>")) {
          const match = sellHtml.match(/<b[^>]*>([^<]+)<\/b>/);
          if (match) {
            change = match[1].trim();
            if (!change.includes("%")) change += "%";
          }
        }
        if (name && buyPrice && sellPrice) {
          let color = "bg-yellow-500";
          if (name.includes("HAS ALTIN") || name.includes("Has Alt\u0131n")) color = "bg-orange-600";
          else if (name.includes("GRAM ALTIN") || name.includes("Gram Alt\u0131n")) color = "bg-orange-500";
          else if (name.includes("ALTIN ONS")) color = "bg-yellow-700";
          else if (name.includes("Ata Alt\u0131n")) color = "bg-amber-500";
          else if (name.includes("\xC7eyrek") && name.includes("Eski")) color = "bg-gray-500";
          else if (name.includes("Yar\u0131m") && name.includes("Eski")) color = "bg-gray-600";
          else if (name.includes("Tam") && name.includes("Eski")) color = "bg-gray-700";
          else if (name.includes("\xC7eyrek")) color = "bg-gray-400";
          else if (name.includes("Yar\u0131m")) color = "bg-gray-500";
          else if (name.includes("Tam")) color = "bg-gray-600";
          else if (name.includes("Be\u015Fli")) color = "bg-amber-600";
          else if (name.includes("14-AYAR") || name.includes("22-AYAR")) color = "bg-orange-400";
          if (name.includes("ALTIN") || name.includes("Alt\u0131n") || name.includes("Gram") || name.includes("Has") || name.includes("\xC7eyrek") || name.includes("Yar\u0131m") || name.includes("Tam") || name.includes("Ata") || name.includes("ONS")) {
            goldPrices.push({
              id: name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
              name,
              buyPrice,
              sellPrice,
              change,
              icon: "",
              color
            });
          }
        }
      }
    });
    console.log(`[${updateCounter}] ${goldPrices.length} alt\u0131n bulundu`);
    return goldPrices;
  } catch (error) {
    console.error(`[${updateCounter}] Alt\u0131n hatas\u0131:`, error);
    return [];
  }
}
async function scrapeCurrencyPrices() {
  try {
    console.log(`[${updateCounter}] D\xF6viz fiyatlar\u0131 \xE7ekiliyor...`);
    const response = await axios.get(CURRENCY_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      },
      timeout: 1e4
    });
    const $ = cheerio.load(response.data);
    const currencyPrices = [];
    const firstTable = $("table").first();
    firstTable.find("tr").each((rowIndex, row) => {
      if (rowIndex === 0) return;
      const $row = $(row);
      const cells = $row.find("td");
      if (cells.length >= 4) {
        let name = $(cells[0]).text().trim();
        name = name.replace(/\n/g, " ").replace(/\s+/g, " ").trim();
        const buyPrice = $(cells[1]).text().trim();
        const sellPrice = $(cells[2]).text().trim();
        let change = "0.00%";
        const changeHtml = $(cells[3]).html() || "";
        if (changeHtml.includes("<b>")) {
          const match = changeHtml.match(/<b[^>]*>([^<]+)<\/b>/);
          if (match) {
            change = match[1].trim();
            if (!change.includes("%")) change += "%";
          }
        }
        if (name && buyPrice && sellPrice && name in currencyTypeMap) {
          currencyPrices.push({
            id: name.toLowerCase().replace(/\s+/g, "-"),
            name,
            buyPrice,
            sellPrice,
            change,
            icon: "",
            color: currencyTypeMap[name].color
          });
        }
      }
    });
    console.log(`[${updateCounter}] ${currencyPrices.length} d\xF6viz bulundu`);
    return currencyPrices;
  } catch (error) {
    console.error(`[${updateCounter}] D\xF6viz hatas\u0131:`, error);
    return [];
  }
}
async function updatePricesAutomatically() {
  try {
    updateCounter++;
    const now = /* @__PURE__ */ new Date();
    const timeString = now.toLocaleTimeString("tr-TR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    console.log(`
[${updateCounter}] === G\xDCNCELLEME BA\u015ELIYOR (${timeString}) ===`);
    const [goldPrices, currencyPrices] = await Promise.all([
      scrapeGoldPrices(),
      scrapeCurrencyPrices()
    ]);
    const prices = {
      goldPrices,
      currencyPrices,
      lastUpdate: timeString
    };
    await storage.updatePrices(prices);
    console.log(`[${updateCounter}] \u2705 G\xDCNCELLEND\u0130: ${goldPrices.length} alt\u0131n, ${currencyPrices.length} d\xF6viz`);
  } catch (error) {
    console.error(`[${updateCounter}] \u274C G\xFCncelleme hatas\u0131:`, error);
  }
}
async function registerRoutes(app2) {
  app2.get("/api/prices", async (_req, res) => {
    try {
      console.log("\u{1F4E1} /api/prices \xE7a\u011Fr\u0131ld\u0131 - yeni veri \xE7ekiliyor...");
      const [goldPrices, currencyPrices] = await Promise.all([
        scrapeGoldPrices(),
        scrapeCurrencyPrices()
      ]);
      const timeString = (/* @__PURE__ */ new Date()).toLocaleTimeString("tr-TR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      const prices = {
        goldPrices,
        currencyPrices,
        lastUpdate: timeString
      };
      res.json(prices);
    } catch (error) {
      console.error("/api/prices hatas\u0131:", error);
      res.status(500).json({
        error: "Fiyat verilerini al\u0131rken bir hata olu\u015Ftu.",
        details: error?.message || "Bilinmeyen hata"
      });
    }
  });
  app2.get("/api/prices/refresh", async (_req, res) => {
    try {
      console.log("\u{1F504} /api/prices/refresh \xE7a\u011Fr\u0131ld\u0131 - manuel g\xFCncelleme...");
      await updatePricesAutomatically();
      const prices = await storage.getLatestPrices();
      if (!prices) {
        throw new Error("Refresh ba\u015Far\u0131s\u0131z");
      }
      res.json(prices);
    } catch (error) {
      console.error("/api/prices/refresh hatas\u0131:", error);
      res.status(500).json({
        error: "Refresh ba\u015Far\u0131s\u0131z",
        details: error?.message || "Bilinmeyen hata"
      });
    }
  });
  const httpServer = createServer(app2);
  const AUTO_UPDATE_INTERVAL = 1e4;
  console.log("\u{1F680} Fiyat g\xFCncelleme sistemi ba\u015Flat\u0131l\u0131yor...");
  setTimeout(() => {
    updatePricesAutomatically();
  }, 2e3);
  const autoUpdateInterval = setInterval(() => {
    updatePricesAutomatically();
  }, AUTO_UPDATE_INTERVAL);
  httpServer.on("close", () => {
    clearInterval(autoUpdateInterval);
    console.log("\u23F9\uFE0F Otomatik g\xFCncelleme durduruldu");
  });
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}

// server/index.ts
var app = express2();
app.use(cors({ origin: "*" }));
app.options("*", cors());
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  const originalJson = res.json.bind(res);
  let captured = void 0;
  res.json = ((body) => {
    captured = body;
    return originalJson(body);
  });
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let line = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (captured) line += ` :: ${JSON.stringify(captured)}`;
      if (line.length > 120) line = line.slice(0, 119) + "\u2026";
      log(line);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    await setupVite(app, server);
  } else {
    app.use(express2.static("dist/public"));
    app.get("*", (_req, res) => {
      res.sendFile("dist/public/index.html", { root: process.cwd() });
    });
  }
  const port = parseInt(process.env.PORT || "5001", 10);
  server.listen(port, "127.0.0.1", () => {
    log(`serving on http://127.0.0.1:${port} (NODE_ENV=${process.env.NODE_ENV || "development"})`);
  });
})();
