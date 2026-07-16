dev:
	docker-compose up --build

tests:
	docker run -e CI=true node:14.7.0-alpine yarn && yarn test

tests-coverage:
	docker run -e CI=true node:14.7.0-alpine yarn && yarn test-coverage

tests-coverage-ci:
	docker run -e CI=true node:14.7.0-alpine yarn && yarn test-coverage-ci

open-coverage-report:
	google-chrome ./coverage/index.html