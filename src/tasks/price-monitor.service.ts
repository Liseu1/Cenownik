import { Injectable, Logger } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";

import { DatabaseService } from "../database/database.service";
import { MailService } from "../mail/mail.service";
import { PriceHistoryService } from "../price-history/price-history.service";
import { PriceScraperService } from "../scraper/price-scraper.service";

@Injectable()
export class PriceMonitorService {
  private readonly logger = new Logger(PriceMonitorService.name);

  constructor(
    private readonly database: DatabaseService,
    private readonly scraper: PriceScraperService,
    private readonly priceHistoryService: PriceHistoryService,
    private readonly mailService: MailService,
  ) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async handleCron() {
    const offersToCheck = await this.database.offer.findMany({
      where: {
        nextCheckAt: {
          lte: new Date(),
        },
      },
      include: {
        user: true,
      },
    });

    if (offersToCheck.length === 0) {
      return;
    }

    for (const offer of offersToCheck) {
      try {
        const currentPrice = await this.scraper.scrapePrice(offer.link);

        if (typeof currentPrice === "number") {
          await this.priceHistoryService.create({
            price: currentPrice,
            thresholdMet: currentPrice <= offer.priceThreshold,
            offerId: offer.id,
          });

          if (currentPrice <= offer.priceThreshold && offer.user.email) {
            this.logger.log("sending");
            await this.mailService.sendPriceAlert(
              offer.user.email,
              offer.name,
              currentPrice,
              offer.link,
            );
          }
        }
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : String(error);
        this.logger.error(
          `Error processing offer ${offer.id.toString()}: ${errorMessage}`,
        );
      } finally {
        const nextCheckDate = new Date();
        nextCheckDate.setSeconds(
          nextCheckDate.getSeconds() + offer.checkInterval,
        );

        await this.database.offer.update({
          where: { id: offer.id },
          data: {
            nextCheckAt: nextCheckDate,
          },
        });
      }
    }
  }
}
