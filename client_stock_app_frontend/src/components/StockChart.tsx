import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, Title, Tooltip, Legend, BarElement } from 'chart.js';
import styled from 'styled-components';


const ChartContainer = styled.div`
  width: 600px;
  height: 270px;
  background-color: #f5f5f5;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  padding-right: 20px;
  margin-left: 20px;
  margin-right: 20px;
  overflow-y: auto;
`;

const ChartTitle = styled.h2`
  font-size: 1.5rem;  
  color: #333;
  margin-bottom: 1.2rem;
  margin-left: 20px;
`;

// Chart.js components register
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface Stock {
    symbol: string;
    price: number;
    previousPrice?: number;
}

interface Props {
    stockData: Stock[];
    selectedStocks: string[];
}

// Determines the color of the bar based on the trend of the stock price. 
// Green indicates the price has gone up from the previous price, and red indicates a decrease. 
// Note: For a more comprehensive analysis of stock trends, additional logic may be required to 
// consider factors beyond simple price comparison, such as volume changes, market conditions, 
// and other financial indicators.
const getPriceTrendColor = (currentPrice: number, previousPrice: number) => {
    return currentPrice > previousPrice ? 'rgba(0, 255, 0, 0.6)' : 'rgba(255, 0, 0, 0.6)';
};

// Component to display a bar chart of selected stock data
const StockChart: React.FC<Props> = ({ stockData, selectedStocks }) => {
    const data = {
        labels: selectedStocks,
        datasets: [
            {
                label: 'Selected Stock Data',
                // Searches for the stock by its symbol in the stockData array.
                // If the stock is found, returns its price. Otherwise, returns 0.
                // Returns 0 if the stock is not found to ensure consistent data structure and prevent errors in calculations or display.
                data: selectedStocks.map(symbol => {
                    const stock = stockData.find(stock => stock.symbol === symbol);
                    return stock ? stock.price : 0;
                }),
                backgroundColor: selectedStocks.map(symbol => {
                    const stock = stockData.find(stock => stock.symbol === symbol);
                    if (stock) {
                        const previousPrice = typeof stock.previousPrice === 'number' ? stock.previousPrice : 0;
                        return getPriceTrendColor(stock.price, previousPrice);
                    } else {
                        return 'grey';
                    }
                }),
            },
        ],
    };

    // Configuration options for the chart - scales, colors
    const options = {
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
                min: 0,
                max: 450,
            },
        },
        plugins: {
            legend: {
                display: true,
                labels: {
                    generateLabels: (chart: any) => [
                        {
                            text: 'Price Up - Green',
                            fillStyle: 'rgba(0, 255, 0, 0.6)',
                        },
                        {
                            text: 'Price Down - Red',
                            fillStyle: 'rgba(255, 0, 0, 0.6)',
                        },
                    ]
                }
            }
        }
    };

    return (
        <div>
            <ChartTitle>Selected Stock Data</ChartTitle>
            <ChartContainer>
                <Bar data={data} options={options} />
            </ChartContainer>
        </div>
    );
};

export default StockChart;
