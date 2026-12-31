import { plainToInstance } from "class-transformer";
import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsString,
  MinLength,
  validateSync,
  Validate,
  ValidatorConstraint,
  type ValidationArguments,
  type ValidatorConstraintInterface,
} from "class-validator";
import type { FieldErrors, FieldValues, Resolver } from "react-hook-form";

export const AREAS = [
  "Kathmandu",
  "Lalitpur",
  "Bhaktapur",
  "Kirtipur",
  "Pokhara",
] as const;

export class LoginPayload {
  @IsEmail({}, { message: "Enter a valid email address." })
  @IsNotEmpty({ message: "Email is required." })
  email!: string;

  @IsString({ message: "Password is required." })
  @MinLength(8, { message: "Password must be at least 8 characters." })
  password!: string;

  @IsBoolean({ message: "Remember me must be selected or cleared." })
  rememberMe!: boolean;
}

@ValidatorConstraint({ name: "passwordsMatch", async: false })
class PasswordsMatchConstraint implements ValidatorConstraintInterface {
  validate(value: unknown, args?: ValidationArguments): boolean {
    const payload = args?.object;
    return (
      typeof value === "string" &&
      payload !== undefined &&
      "password" in payload &&
      value === payload.password
    );
  }
}

export class SignupPayload {
  @IsEmail({}, { message: "Enter a valid email address." })
  @IsNotEmpty({ message: "Email is required." })
  email!: string;

  @IsString({ message: "Password is required." })
  @MinLength(8, { message: "Password must be at least 8 characters." })
  password!: string;

  @IsString({ message: "Confirm your password." })
  @Validate(PasswordsMatchConstraint, { message: "Passwords do not match." })
  confirmPassword!: string;

  @IsIn([...AREAS], { message: "Choose your nearby area." })
  area!: string;
}

export class ForgotPasswordPayload {
  @IsEmail({}, { message: "Enter a valid email address." })
  @IsNotEmpty({ message: "Email is required." })
  email!: string;
}

export function classValidatorResolver<TFieldValues extends FieldValues>(
  Payload: new () => object,
): Resolver<TFieldValues> {
  return async (values) => {
    const validationErrors = validateSync(plainToInstance(Payload, values));
    const errors: FieldErrors<TFieldValues> = {};

    for (const validationError of validationErrors) {
      const message = Object.values(validationError.constraints ?? {})[0];
      if (message) {
        Object.assign(errors, {
          [validationError.property]: { type: "validate", message },
        });
      }
    }

    if (validationErrors.length > 0) {
      return { values: {}, errors };
    }

    return { values, errors: {} };
  };
}
