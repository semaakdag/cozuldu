import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import axios from "axios";
import * as cheerio from "cheerio";
import { type GoldPrice, type CurrencyPrice } from "@shared/schema";

const GOLD_URL = "https://canlialtinfiyatlari.com/";
const CURRENCY_URL = "https://canlialtinfiyatlari.com/doviz";

const goldTypeMap: Record<string, { color: string }> = {
  "ALTIN ONS": { color: "bg-yellow-700" },
  "HAS ALTIN": { color: "bg-orange-600" },
  "GRAM ALTIN": { color: "bg-orange-500" },
  "Ata Altın": { color: "bg-amber-500" },
  "Çeyrek (Eski)": { color: "bg-gray-500" },
  "Yarım (Eski)": { color: "bg-gray-600" },
  "Tam (Eski)": { color: "bg-gray-700" },
};

const currencyTypeMap: Record<string, { color: string }> = {
  Dolar: { color: "bg-green-500" },
  Euro: { color: "bg-blue-500" },
  Pound: { color: "bg-indigo-500" },
  "İsviçre Frangı": { color: "bg-red-600" },
  Riyal: { color: "bg-green-600" },
  "Bulgar Levası": { color: "bg-green-700" },
  Manat: { color: "bg-blue-600" },
  "Dirhem (BAE)": { color: "bg-yellow-800" },
  "Avustralya Doları": { color: "bg-orange-700" },
  "Japon Yeni": { color: "bg-red-700" },
  "Kanada Doları": { color: "bg-red-800" },
  "Norveç Kronu": { color: "bg-blue-700" },
  "İsveç Kronu": { color: "bg-blue-800" },
  "Hong Kong Doları": { color: "bg-pink-600" },
  "Danimarka Kronu": { color: "bg-pink-700" },
  Ruble: { color: "bg-purple-600" },
  "Çin Yuanı": { color: "bg-red-900" },
  "Hindistan Rupisi": { color: "bg-orange-800" },
};

async function scrapeGoldPrices(): Promise<GoldPrice[]> {
  try {
    const response = await axios.get(GOLD_URL, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      },
    });

    const $ = cheerio.load(response.data);
    const goldPrices: GoldPrice[] = [];

    const kapalicarsiTable = $("div.tab-content div#tab2 table");

    kapalicarsiTable.find("tr").each((rowIndex, rowElement) => {
      if (rowIndex === 0) return;

      const $row = $(rowElement);
      const cells = $row.find("td");
      if (cells.length >= 3) {
        const name = $(cells[0]).find(".cesit").text().trim();
        const buyPrice = $(cells[1]).text().trim();
        const sellPrice = $(cells[2]).text().trim();

        let change = "0.00%";
        const boldPercent = $(cells[2]).find("b").text().trim();
        if (boldPercent) change = boldPercent + "%";
        else {
          const spanPercent = $(cells[2]).find("span").text().trim();
          if (spanPercent) change = spanPercent.includes("%") ? spanPercent : spanPercent + "%";
        }

        if (name && buyPrice && sellPrice && name in goldTypeMap) {
          goldPrices.push({
            id: name.toLowerCase().replace(/\s+/g, "-"),
            name,
            buyPrice,
            sellPrice,
            change,
            icon: "",
            color: goldTypeMap[name].color,
          });
        }
      }
    });

    return goldPrices;
  } catch (error) {
    console.error("Error scraping gold prices:", error);
    return [];
  }
}

async function scrapeUzmanparaCurrencies(): Promise<CurrencyPrice[]> {
  try {
    const response = await axios.get("https://uzmanpara.milliyet.com.tr/doviz-kurlari/", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      },
    });

    const $ = cheerio.load(response.data);
    const currencyPrices: CurrencyPrice[] = [];

    const currencyTable = $("div.box.box7.box11 table tbody");

    currencyTable.find("tr").each((_, element) => {
      const $row = $(element);
      const cells = $row.find("td");
      if (cells.length >= 6) {
        const name = $(cells[1]).find("a").text().trim();
        const buyPrice = $(cells[2]).text().trim();
        const sellPrice = $(cells[3]).text().trim();
        let change = $(cells[4]).text().trim();
        if (!change) change = "0.00%";

        let mappedName = name;
        if (name === "ABD Doları") mappedName = "Dolar";
        if (name === "İngiliz Sterlini") mappedName = "Pound";
        if (name === "Rus Rublesi") mappedName = "Ruble";
        if (name === "100 Japon Yeni") mappedName = "Japon Yeni";

        if (mappedName in currencyTypeMap) {
          currencyPrices.push({
            id: mappedName.toLowerCase().replace(/\s+/g, "-"),
            name: mappedName,
            buyPrice,
            sellPrice,
            change,
            icon: "",
            color: currencyTypeMap[mappedName].color,
          });
        }
      }
    });

    return currencyPrices;
  } catch (error) {
    console.error("Uzmanpara döviz kurları çekilirken hata:", error);
    return [];
  }
}

async function scrapeCurrencyPrices(): Promise<CurrencyPrice[]> {
  const uzmanparaPrices = await scrapeUzmanparaCurrencies();
  if (uzmanparaPrices.length > 0) return uzmanparaPrices;

  try {
    const response = await axios.get(CURRENCY_URL, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      },
    });

    const $ = cheerio.load(response.data);
    const currencyPrices: CurrencyPrice[] = [];
    const processedNames = new Set<string>();

    const mainTable = $("table.altin-3").first();

    mainTable.find("tr").each((index, element) => {
      if (index === 0) return;

      const $row = $(element);
      const cells = $row.find("td");
      if (cells.length >= 4) {
        let name = $(cells[0]).find("a").text().trim() || $(cells[0]).text().trim();
        const buyPrice = $(cells[1]).text().trim();
        const sellPrice = $(cells[2]).text().trim();

        let change = "0.00%";
        const changeBold = $(cells[3]).find("b").text().trim();
        if (changeBold) change = changeBold.includes("%") ? changeBold : changeBold + "%";

        if (name && buyPrice && sellPrice && name in currencyTypeMap && !processedNames.has(name)) {
          processedNames.add(name);
          currencyPrices.push({
            id: name.toLowerCase().replace(/\s+/g, "-"),
            name,
            buyPrice,
            sellPrice,
            change,
            icon: "",
            color: currencyTypeMap[name].color,
          });
        }
      }
    });

    return currencyPrices;
  } catch (error) {
    console.error("Döviz kurları çekilirken hata:", error);
    return [];
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/prices", async (_req, res) => {
    try {
      let prices = await storage.getLatestPrices();

      if (!prices) {
        const [goldPrices, currencyPrices] = await Promise.all([scrapeGoldPrices(), scrapeCurrencyPrices()]);
        prices = {
          goldPrices,
          currencyPrices,
          lastUpdate: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
        };
        await storage.updatePrices(prices);
      }

      res.json(prices);
    } catch (error) {
      console.error("Error fetching prices:", error);
      res.status(500).json({ error: "Fiyat verilerini alırken bir hata oluştu." });
    }
  });

  // ✅ GET refresh
  app.get("/api/prices/refresh", async (_req, res) => {
    try {
      const [goldPrices, currencyPrices] = await Promise.all([scrapeGoldPrices(), scrapeCurrencyPrices()]);
      const prices = {
        goldPrices,
        currencyPrices,
        lastUpdate: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
      };
      await storage.updatePrices(prices);
      res.json(prices);
    } catch (error) {
      console.error("Refresh failed:", error);
      res.status(500).json({ error: "Refresh failed", details: error });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
