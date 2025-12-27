import puppeteer from "puppeteer-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";

import { Injectable, Logger } from "@nestjs/common";

puppeteer.use(StealthPlugin());

@Injectable()
export class PriceScraperService {
  private readonly logger = new Logger(PriceScraperService.name);

  async scrapePrice(url: string) {
    if (process.env.NODE_ENV === "test") {
      return;
    }
    const userAgent =
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
    const browser = await puppeteer.launch({
      headless: true,
      args: [`--user-agent=${userAgent}`],
    });

    try {
      const page = await browser.newPage();
      await page.goto(url, { waitUntil: "networkidle2", timeout: 60_000 });

      const priceSelector = ".price-template__large--total";
      const decimalPriceSelector = ".price-template__large--decimal";

      try {
        await page.waitForSelector(priceSelector, { timeout: 10_000 });
        await page.waitForSelector(decimalPriceSelector, { timeout: 10_000 });
      } catch {
        this.logger.error(`Failed to fetch price of ${url} `);
        return;
      }

      let price = await page.$eval(priceSelector, (element) =>
        element.textContent.trim(),
      );
      const decimalPrice = await page.$eval(decimalPriceSelector, (element) =>
        element.textContent.trim(),
      );
      price = price.replaceAll(/\s/g, "");

      const finalPrice =
        Number.parseInt(price) + Number.parseFloat(decimalPrice) / 100;

      return finalPrice;
    } catch (error) {
      if (error instanceof Error) {
        this.logger.error(`Puppeteer error: ${error.message} for ${url}`);
      } else {
        this.logger.error(`Unknown Puppeteer error for ${url}`);
      }
    } finally {
      await browser.close();
    }
  }
}
