import Stock_List from './stock_list.json';

// 개별 주식의 가격 시뮬레이션을 담당하는 클래스
class PriceSimulator {
  public symbol: string;
  private previousPrice: number;
  private drift = 0.05;      // 연간 기대 수익률
  private volatility = 0.2;  // 연간 변동성
  private timeInterval = 1 / 252; // 거래일 기준 하루
  private priceHistory: number[] = [];

  constructor(symbol: string, initialPrice: number) {
    this.symbol = symbol;
    this.previousPrice = initialPrice;
  }

  // 표준 정규분포를 따르는 난수 생성 (Box-Muller transform 사용)
  private generateStandardNormal(): number {
    const u = Math.random();
    const v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  // 다음 가격을 시뮬레이션하여 반환
  public generatePrice(): number {
    const Z = this.generateStandardNormal();
    const priceChange =
      this.drift * this.previousPrice * this.timeInterval +
      this.volatility * this.previousPrice * Math.sqrt(this.timeInterval) * Z;

    const newPrice = this.previousPrice + priceChange;
    this.priceHistory.push(newPrice);
    this.previousPrice = newPrice;

    return newPrice;
  }

  // 가격 히스토리를 반환 (필요 시 사용 가능)
  public getPriceHistory(): number[] {
    return this.priceHistory;
  }
}

// 초기 주식 목록을 불러와 복사
export const stockListWithInitialPrice: { [symbol: string]: number } = { ...Stock_List };

// 각 주식 종목별 시뮬레이터 인스턴스를 생성
const simulators: { [symbol: string]: PriceSimulator } = {};

for (const symbol in stockListWithInitialPrice) {
  simulators[symbol] = new PriceSimulator(symbol, stockListWithInitialPrice[symbol]);
}

// 외부에서 주어진 symbol로 가격 시뮬레이션 값을 얻는 함수
export function generatePrice(symbol: string): number {
  const simulator = simulators[symbol];
  if (!simulator) {
    console.error(`"${symbol}" not found in stock list.`);
    return 0;
  }

  return simulator.generatePrice();
}

// 선택적으로 히스토리 반환 기능도 export 가능
export function getPriceHistory(symbol: string): number[] {
  const simulator = simulators[symbol];
  if (!simulator) {
    return [];
  }
  return simulator.getPriceHistory();
}

export default generatePrice;
