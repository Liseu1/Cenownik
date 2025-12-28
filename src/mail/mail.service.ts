import { MailerService } from "@nestjs-modules/mailer";

import { Injectable } from "@nestjs/common";

@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {}

  async sendPriceAlert(
    email: string,
    name: string,
    price: number,
    link: string,
  ) {
    await this.mailerService.sendMail({
      to: email,
      subject: `Spadła cena oferty: ${name}`,
      template: "./price-alert",
      context: {
        name,
        price,
        link,
      },
    });
  }
}
