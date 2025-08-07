import React from 'react';
import styled from 'styled-components';

interface StockPrice {
    symbol: string;
    price: number;
}

interface Props {
    stockData: StockPrice[];
    selectedStocks: string[];
    toggleStockSelect: (symbol: string) => void;
}

// Props for styled component 'Card' to handle styling based on the index.
type CardProps = {
    $index: number;
};

const SecondTitle = styled.h2`
font-size: 1.5rem;
color: #333;
margin-bottom: 1.2rem;
width: 200px;
white-space: nowrap;
padding-left: 20px;
`

const StockList = styled.div`
  width: 100%; 
  border-collapse: collapse;
  font-size: 0.8rem;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 10px;
  margin-bottom: 20px;
  padding-left: 20px;
`;

// Sets alternating background colors for the cards based on their index to improve visual distinction.
const Card = styled.div<CardProps>`
  width: 150px;
  display: flex;
  align-items: center;
  padding: 0.5rem;
  background-color: ${(props) => (props.$index % 2 === 0 ? '#f9f9f9' : '#e9e9e9')}; 
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  input[type='checkbox'] {
    margin-right: 30px;
  }
`;

const StockListContainer: React.FC<Props> = ({ stockData, selectedStocks, toggleStockSelect }) => {
    return (
        <div>
            <SecondTitle>Stock Data</SecondTitle>
            <StockList>
                {stockData.map((stock, index) => (
                    <Card $index={index} key={stock.symbol}>
                        <input
                            type='checkbox'
                            checked={selectedStocks.includes(stock.symbol)}
                            onChange={() => toggleStockSelect(stock.symbol)}
                        />
                        {stock.symbol}: {stock.price.toFixed(2)}
                    </Card>
                ))}
            </StockList>
        </div>
    );
}

export default StockListContainer;
