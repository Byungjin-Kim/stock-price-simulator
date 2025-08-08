"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPriceHistory = exports.generatePrice = exports.stockListWithInitialPrice = void 0;
const stock_list_json_1 = __importDefault(require("./stock_list.json"));
// 개별 주식의 가격 시뮬레이션을 담당하는 클래스
class PriceSimulator {
    constructor(symbol, initialPrice) {
        this.drift = 0.05; // 연간 기대 수익률
        this.volatility = 0.2; // 연간 변동성
        this.timeInterval = 1 / 252; // 거래일 기준 하루
        this.priceHistory = [];
        this.symbol = symbol;
        this.previousPrice = initialPrice;
    }
    // 표준 정규분포를 따르는 난수 생성 (Box-Muller transform 사용)
    generateStandardNormal() {
        const u = Math.random();
        const v = Math.random();
        return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    }
    // 다음 가격을 시뮬레이션하여 반환
    generatePrice() {
        const Z = this.generateStandardNormal();
        const priceChange = this.drift * this.previousPrice * this.timeInterval +
            this.volatility * this.previousPrice * Math.sqrt(this.timeInterval) * Z;
        const newPrice = this.previousPrice + priceChange;
        this.priceHistory.push(newPrice);
        this.previousPrice = newPrice;
        return newPrice;
    }
    // 가격 히스토리를 반환 (필요 시 사용 가능)
    getPriceHistory() {
        return this.priceHistory;
    }
}
// 초기 주식 목록을 불러와 복사
exports.stockListWithInitialPrice = Object.assign({}, stock_list_json_1.default);
// 각 주식 종목별 시뮬레이터 인스턴스를 생성
const simulators = {};
for (const symbol in exports.stockListWithInitialPrice) {
    simulators[symbol] = new PriceSimulator(symbol, exports.stockListWithInitialPrice[symbol]);
}
// 외부에서 주어진 symbol로 가격 시뮬레이션 값을 얻는 함수
function generatePrice(symbol) {
    const simulator = simulators[symbol];
    if (!simulator) {
        console.error(`"${symbol}" not found in stock list.`);
        return 0;
    }
    return simulator.generatePrice();
}
exports.generatePrice = generatePrice;
// 선택적으로 히스토리 반환 기능도 export 가능
function getPriceHistory(symbol) {
    const simulator = simulators[symbol];
    if (!simulator) {
        return [];
    }
    return simulator.getPriceHistory();
}
exports.getPriceHistory = getPriceHistory;
exports.default = generatePrice;
