# arbot

Crypto arbitrage **simulator**: it monitored quotes across Brazilian exchanges and simulated profit operations between them. It never traded real money.

Historical archive (2020 - 2021), originally developed under the codename *forseti*. Earlier prototypes of the idea (2019) explored API foundations in JavaScript, PHP and TypeScript; this operator is the iteration that actually worked. Not maintained.

## How it works

Every operation cycle (`OPERATION_INTERVAL`):

1. HTTP adapters (`src/infrastructure/exchange/http/`) collect current quotations from four Brazilian exchanges.
2. The `Operator` (`src/application/operator.ts`) picks the best sell and the best buy across exchanges.
3. Accounts registered for that exchange pair have their own rules applied: operation value and minimum acceptable profit.
4. Valid opportunities become `Arbitrage` records (sell operation, buy operation, computed profit) persisted in MongoDB. No orders are ever sent to the exchanges.

## Architecture

Layered design with dependency injection:

| Layer | Contents |
| --- | --- |
| `src/domain` | Entities and repository contracts: `Exchange`, `Quotation`, `Account`, `OperationOption`, `Arbitrage`, `Operation` |
| `src/application` | The `Operator` orchestration and register services |
| `src/infrastructure` | Exchange HTTP adapters, MongoDB repositories, HTTP actions and the DI container |

The repository also carries Docker Compose for local development.

## Running

```sh
cp .env.example .env
docker-compose up -d
yarn install
yarn dev
```

## Outcome

In practice, spreads rarely survived fees, slippage and transfer times, which is exactly what the simulator was built to measure. The project remains as a record of exchange integrations, real-time data handling and the math of arbitrage.

## License

MIT
