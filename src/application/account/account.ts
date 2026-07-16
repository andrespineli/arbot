import { OperationOption } from "@arbot/application/account/operation-option";

export class Account {
  private name: string;
  private email: string;
  private password: string;
  private operationOption: OperationOption;

  private constructor(
    name: string,
    email: string,
    password: string,
    operationOption: OperationOption | null
  ) {
    this.name = name;
    this.email = email;
    this.password = password;
    this.operationOption = operationOption;
  }

  public static build(data: any): Account {
    return new Account(
      data.name,
      data.email,
      data.password,
      OperationOption.build(data.operationOption)
    );
  }

  public getName(): string {
    return this.name;
  }

  public getEmail(): string {
    return this.email;
  }

  public getPassword(): string {
    return this.password;
  }

  public getOperationOption(): OperationOption | null {
    return this.operationOption;
  }
}