import express from 'express';

import WebSocket from 'ws';
import generatePrice, { stockListWithInitialPrice } from './PriceSimulator';

const app = express();

const server = app.listen(8080, () => {
  console.log('Server listening on port 8080');
});

const wss = new WebSocket.Server({ server });

app.get('/', (req, res) => {
  res.send('Stock App Server is running');
});

wss.on('connection', (ws) => {
  console.log('Server connected!');

  const sendStockData = () => {
    const stockData = {} as Record<string, number>;

    for (const symbol in stockListWithInitialPrice) {
      stockData[symbol] = generatePrice(symbol);
    }

    ws.send(JSON.stringify(stockData));

  };

  const stockDataInterval = setInterval(sendStockData, 100);

  ws.onerror = function (error) {
    console.error('WebSocket Error: ' + error);
  };

  ws.on('close', () => {
    clearInterval(stockDataInterval);
  });
});
