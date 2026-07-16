import Joi, { ObjectSchema } from "joi";
import { Validator } from "@arbot/infrastructure/shared/http/action/validator";

export class RegisterSchema extends Validator {
  protected SCHEMA: ObjectSchema = Joi.object({
    name: Joi.string()
      .min(3)
      .max(255)
      .required(),
  
    symbol: Joi.string()
      .min(3)
      .max(255)
      .required(),
  
    tax: Joi.number()
      .min(0.01)
      .max(10)
      .required(),
  });
}
