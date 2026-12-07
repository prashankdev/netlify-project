const express = require('express');
const logRequest = require('./middleware/logRequest');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Apply middleware globally
app.use(logRequest);

// Mount routes
app.use('/', routes);

app.get('/', (req, res) => {
  res.send('Request Logger Backend is running');
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
