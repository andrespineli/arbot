import { ObjectSchema } from "joi";

export abstract class Validator {
  protected SCHEMA: ObjectSchema;

  public validate(data: any): any {
    const validation = this.SCHEMA.validate(data);

    console.log('validation', validation)

    return !validation.error
      ? this.onValid(validation)
      : this.onInvalid(validation)
  }

  private onValid(validation: any): any {
    return validation.value;
  }

  private onInvalid(validation: any): any {
    if (!validation.success) {
      throw new Error(validation.error.message);
    }
  }
}