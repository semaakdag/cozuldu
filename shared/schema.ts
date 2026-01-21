import { z } from "zod";

export const goldPriceSchema = z.object({
  id: z.string(),
  name: z.string(),
  buyPrice: z.string(),
  sellPrice: z.string(),
  change: z.string(),
  icon: z.string(),
  color: z.string(),
});

export const currencyPriceSchema = z.object({
  id: z.string(),
  name: z.string(),
  buyPrice: z.string(),
  sellPrice: z.string(),
  change: z.string(),
  icon: z.string(),
  color: z.string(),
});

export const scrapingResponseSchema = z.object({
  goldPrices: z.array(goldPriceSchema),
  currencyPrices: z.array(currencyPriceSchema),
  lastUpdate: z.string(),
});

export type GoldPrice = z.infer<typeof goldPriceSchema>;
export type CurrencyPrice = z.infer<typeof currencyPriceSchema>;
export type ScrapingResponse = z.infer<typeof scrapingResponseSchema>;
