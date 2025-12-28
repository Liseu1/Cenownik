import { Module } from "@nestjs/common";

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
  providers: [DatabaseService],
})
export class AppModule {}
