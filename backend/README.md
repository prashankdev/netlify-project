# Request Logger Backend

Simple Express backend that demonstrates a custom middleware which logs request method, URL, response status, and duration in milliseconds.

Quick start

1. Install dependencies

```bash
cd backend
npm install
```

2. Run

```bash
npm start
```

3. Test

```bash
# GET /time
curl http://localhost:3000/time

# POST /echo
curl -X POST -H "Content-Type: application/json" -d '{"msg":"hello"}' http://localhost:3000/echo
```

You should see logs like:

[Request] GET /time 200 - 0.123 ms

The middleware is in `middleware/logRequest.js`. It uses `process.hrtime.bigint()` for high-resolution timing and logs on the response `finish` event.
