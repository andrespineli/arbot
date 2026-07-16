import { Response, Request } from "express";
import { Action } from "@arbot/infrastructure/shared/http/action/action";
import { RegisterSchema as Schema } from "@arbot/infrastructure/shared/http/action/exchange/register-schema";
import { RegisterService as Service } from "@arbot/application/exchange/register-service";
import { Exchange as ExchangeDTO } from "@arbot/application/exchange/exchange";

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
    const exchange: ExchangeDTO = ExchangeDTO.build(body);
    const result = await this.service.execute(exchange);

    return response.status(200).send({
      success: true,
      data: result
    });
  }
}

