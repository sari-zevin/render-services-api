const express = require('express');
const https = require('https');

const app = express();
const PORT = process.env.PORT || 3000;

// ה-API Key שלך מ-Render (החליפי את הטקסט הזה!)
const RENDER_API_KEY = process.env.RENDER_API_KEY || 'rnd_NBuATLgroRKIcP4FscAwx4xriEaK';

// Endpoint לקבלת רשימת השירותים
app.get('/services', (req, res) => {
  const options = {
    hostname: 'api.render.com',
    path: '/v1/services',
    method: 'GET',
    headers: {
      'Accept': 'application/json',
      'Authorization': `Bearer ${RENDER_API_KEY}`
    }
  };

  const request = https.request(options, (response) => {
    let data = '';

    response.on('data', (chunk) => {
      data += chunk;
    });

    response.on('end', () => {
      try {
        const services = JSON.parse(data);
        res.json({
          success: true,
          count: services.length,
          services: services
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          error: 'Failed to parse response'
        });
      }
    });
  });

  request.on('error', (error) => {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  });

  request.end();
});

// Route בסיסי לבדיקה
app.get('/', (req, res) => {
  res.json({
    message: 'Render Services API',
    endpoints: {
      '/services': 'Get list of all Render services'
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});