import Router from "express-promise-router";
import { Dependencies } from "@arbot/dependencies";

const routes = Router();

routes.get('/health', (req, res) => {
  res.send({ "status": "ok" });
});

routes.post('/exchanges', async (req, res) => {
  return await Dependencies.get('ExchangeRegisterAction').execute(req, res);

});

routes.post('/accounts', async (req, res) => {
  return await Dependencies.get('AccountRegisterAction').execute(req, res);
});

export default routes;