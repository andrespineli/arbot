import { Response, Request } from "express";

export interface Action {
  execute(request: Request, response: Response): Promise<Response>;
}