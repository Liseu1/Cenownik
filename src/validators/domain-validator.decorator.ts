import { ValidatorConstraint, registerDecorator } from "class-validator";
import type {
  ValidationOptions,
  ValidatorConstraintInterface,
} from "class-validator";

@ValidatorConstraint({ name: "isValidDomain", async: false })
export class IsValidDomain implements ValidatorConstraintInterface {
  validate(url: string) {
    try {
      const parseUrl = new URL(url);
      const validDomains = ["euro.com.pl", "www.euro.com.pl"];
      return validDomains.includes(parseUrl.hostname);
    } catch {
      return false;
    }
  }
  defaultMessage() {
    return "Link must be from euro.com.pl shop";
  }
}

export function IsAllowedDomain(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsValidDomain,
    });
  };
}
