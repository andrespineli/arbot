import { Response, Request } from "express";
import { Action } from "@arbot/infrastructure/shared/http/action/action";
import { RegisterSchema as Schema } from "@arbot/infrastructure/shared/http/action/account/register-schema";
import { RegisterService as Service } from "@arbot/application/account/register-service";
import { Account as AccountDTO } from "@arbot/application/account/account";

export class Register implements Action {
  private schema: Schema;
  private service: Service;

  public constructor(
    schema: Schema,
    service: Service
  ) {
    this.schema = schema;
    this.service = service;
  }

  public async execute(request: Request, response: Response): Promise<Response> {
    const body = this.schema.validate(request.body)
    const account: AccountDTO = AccountDTO.build(body);
    const result = await this.service.execute(account);

    return response.status(200).send({
      success: true,
      data: result
    });
  }
}

