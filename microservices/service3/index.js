const express = require('express');
const app = express();
const PORT = 3003;

app.get('/', (req, res) => {
  res.send('Hello from Service 3!');
});

app.listen(PORT, () => {
  console.log(`Service 3 running on port ${PORT}`);
});