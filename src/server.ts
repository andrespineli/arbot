import express from "express";
import bodyParser from "body-parser";
import routes from "@arbot/routes";

const server = express();

server.use(bodyParser.json());
server.use(routes);

server.use((err: any, req: any, res: any, next: any) => {
  console.log(err);
  return res.status(400).send({
    success: false,
    data: [err.message]
  });
});

export default server;