const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ 
    message: 'Hello from Node.js app running in Tilt.',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    microservice_storage_url: process.env.MICROSERVICE_STORAGE_URL || 'not set' 
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});