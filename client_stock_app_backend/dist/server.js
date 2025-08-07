"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const ws_1 = __importDefault(require("ws"));
const PriceSimulator_1 = __importStar(require("./PriceSimulator"));
const app = (0, express_1.default)();
const server = app.listen(8080, () => {
    console.log('Server listening on port 8080');
});
const wss = new ws_1.default.Server({ server });
app.get('/', (req, res) => {
    res.send('Stock App Server is running');
});
wss.on('connection', (ws) => {
    console.log('Server connected!');
    const sendStockData = () => {
        const stockData = {};
        for (const symbol in PriceSimulator_1.stockListWithInitialPrice) {
            stockData[symbol] = (0, PriceSimulator_1.default)(symbol);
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
