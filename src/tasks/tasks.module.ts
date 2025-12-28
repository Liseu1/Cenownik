import { Module } from "@nestjs/common";
import { ScheduleModule } from "@nestjs/schedule";

import { DatabaseModule } from "../database/database.module";
import { MailModule } from "../mail/mail.module";
import { PriceHistoryModule } from "../price-history/price-history.module";
import { ScrapingModule } from "../scraper/scraper.module";
import { PriceMonitorService } from "./price-monitor.service";

@Module({
  imports: [
    ScheduleModule.forRoot(),
    ScrapingModule,
    DatabaseModule,
    PriceHistoryModule,
    MailModule,
  ],
  providers: [PriceMonitorService],
})
export class TasksModule {}
