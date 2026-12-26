import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

const MAX_EMAIL_LENGTH = 254;

// dot-atom local part only; a quoted local part can hide another address.
// the domain is lowercase only, as other checks compare it case-sensitively.
const GIST_EMAIL_PATTERN =
  /^[A-Za-z0-9_%+-]+(?:\.[A-Za-z0-9_%+-]+)*@(?:gm\.)?gist\.ac\.kr$/;

export function IsGistEmail(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: GistEmailValidator,
    });
  };
}

@ValidatorConstraint()
export class GistEmailValidator implements ValidatorConstraintInterface {
  validate(value: unknown): boolean {
    if (typeof value !== 'string') return false;
    if (value.length > MAX_EMAIL_LENGTH) return false;
    return GIST_EMAIL_PATTERN.test(value);
  }
}
