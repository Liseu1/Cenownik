import { Module } from "@nestjs/common";

import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { DatabaseModule } from "./database/database.module";
import { DatabaseService } from "./database/database.service";
import { OfferModule } from "./offer/offer.module";
import { TasksModule } from "./tasks/tasks.module";
import { UserModule } from "./user/user.module";

@Module({
  imports: [
    DatabaseModule,
    UserModule,
    OfferModule,
    ...(process.env.NODE_ENV === "test" ? [] : [TasksModule]),
  ],
  controllers: [AppController],
  providers: [AppService, DatabaseService],
})
export class AppModule {}
