import Joi, { ObjectSchema } from "joi";
import { Validator } from "@arbot/infrastructure/shared/http/action/validator";

export class RegisterSchema extends Validator {
  protected SCHEMA: ObjectSchema = Joi.object({
    name: Joi.string()
      .min(3)
      .max(255)
      .required(),

    email: Joi.string()
      .min(3)
      .max(255)
      .required(),

    password: Joi.string()
      .min(3)
      .max(255)
      .required(),

    operationOption: Joi.object({
      operationValue: Joi.number()
        .min(3)
        .max(255)
        .optional()
        .default(null),

      minProfit: Joi.number()
        .min(3)
        .max(255)
        .optional()
        .default(null)
    })
      .optional()
      .default({})
  });
}
