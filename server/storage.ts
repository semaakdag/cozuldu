import { type GoldPrice, type CurrencyPrice, type ScrapingResponse } from "@shared/schema";

export interface IStorage {
  getLatestPrices(): Promise<ScrapingResponse | undefined>;
  updatePrices(data: ScrapingResponse): Promise<void>;
}

export class MemStorage implements IStorage {
  private latestPrices: ScrapingResponse | undefined;

  constructor() {
    this.latestPrices = undefined;
  }

  async getLatestPrices(): Promise<ScrapingResponse | undefined> {
    return this.latestPrices;
  }

  async updatePrices(data: ScrapingResponse): Promise<void> {
    this.latestPrices = data;
  }
}

export const storage = new MemStorage();
