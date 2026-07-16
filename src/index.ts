import dotenv from "dotenv";
import server from "@arbot/server";
import { Operator } from "@arbot/application/operator";
import { Dependencies } from "@arbot/dependencies";
import { Database } from "@arbot/infrastructure/shared/database/database";

dotenv.config();

server.listen(process.env.HTTP_PORT, () => {
  console.log(`Server listening on port ${process.env.HTTP_PORT}`);
  console.log(`API throttling rate is ${process.env.OPERATION_INVERVAL} second(s)`)
});

const database: Database = Dependencies.get('Database');
database.connect();

const operator: Operator = Dependencies.get('Operator');

const interval: number = parseInt(process.env.OPERATION_INTERVAL) * 1000;

setInterval(() => {
  operator.try();
}, interval);