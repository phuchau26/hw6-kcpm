# G5 CI runtime helpers

`prepare_ci_environment.js` creates a disposable registered user at runtime and writes an ignored environment file. It never commits credentials or JWTs. `verify_ci_evidence.js` validates the actual Newman request metadata for `X-Student-Id: 23120252`.

The passing demonstration runs the Login collection only; it is a meaningful CI scope, not a claim that the full 121-record suite passes.
