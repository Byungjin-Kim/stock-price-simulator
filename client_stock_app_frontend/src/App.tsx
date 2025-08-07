import React, { useEffect, useState } from 'react';
import StockListContainer from './components/StockListContainer';
import StockChart from './components/StockChart';
import News from './components/News';
import NotePad from './components/NotePad';

import styled from 'styled-components';

// stock price interface
interface StockPrice {
  symbol: string;
  price: number;
}

type StreamingTitleProps = {
  $status: string; // The `$` prefix indicates this prop is for styled-component styling only.
};

const Header = styled.header`
background-color: #1879c7;
color: #f5fbff;
margin-top: 0;
height: auto;
position: relative;
top: -20px;
`
const FirstTitle = styled.h1`
display: flex;
justify-content: center;
align-items: center;
height: 60px;
font-family: 'Roboto', sans-serif;
font-weight: 700; // Bold weight
font-weight: bold;
`

// Define styles for the streaming title, where the color changes based on the connection status (connected/disconnected).
const StreamingTitle = styled.p<StreamingTitleProps>`
  margin-left: 30px;
  font-family: "Cormorant SC", serif;
  font-weight: bold;
  font-size: 18px;

  span {
    color: ${(props) => (props.$status === 'Connected' ? 'green' : 'red')};
    background-color: white;
    padding-left: 4px;
    padding-right: 4px;
  }
`;

const DateTime = styled.p`
margin-left: 30px;
font-weight: bold;
font-family: "Cormorant SC", serif;
font-size: 18px;
`

const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr); 
  gap: 20px;
  padding: 10px;
  background-color: #ffffff;
  height: 80vh;
  font-family: 'Roboto', sans-serif;
  font-weight: 800; // Bold weight
`;

function App() {
  const URL = 'ws://localhost:8080/' // The WebSocket server URL

  const [check, setCheck] = useState('Disconnected'); // WebSocket connection status
  const [stockData, setStockData] = useState<Record<string, StockPrice>>({});
  const [selectedStocks, setSelectedStocks] = useState<string[]>([]);
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    //Initialize the WebSocket connection. URL(ws://localhost:8080/) server connection
    const ws = new WebSocket(URL);

    ws.onopen = () => {
      setCheck('Connected');
    };

    ws.onmessage = (e) => {
      // Parse the received data as JSON
      const data: Record<string, number> = JSON.parse(e.data);
      const formattedData: Record<string, StockPrice> = {};

      for (const [symbol, price] of Object.entries(data)) {
        formattedData[symbol] = {
          symbol,
          price
        };
      }
      setStockData(formattedData);
    }

    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleString());
    }
    updateTime();
    // Update the current time every 1 second
    const intervalTime = setInterval(updateTime, 1000);

    ws.onerror = (err) => {
      console.error('DisConnected', err);
    }

    ws.onclose = () => {
      setCheck('DisConnected');
    }

    // Cleanup function to close WebSocket connection and clear the timer on component unmount
    return () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.close();
      }
      clearInterval(intervalTime);
    }
  }, [])

  // Function to toggle stock selection
  const toggleStockSelect = (symbol: string) => {
    setSelectedStocks(prev => {
      if (prev.includes(symbol)) {
        return prev.filter(sym => sym !== symbol);
      } else {
        return [...prev, symbol];
      }
    });
  }

  return (
    <div className="App">
      <Header>
        <FirstTitle>Real-Time Stock Price Streaming Service</FirstTitle>
        <DateTime>{currentTime}</DateTime>
        <StreamingTitle $status={check}>
          <span>Streaming Status: {check}</span>
        </StreamingTitle>
      </Header>
      <Container>
        <StockListContainer
          stockData={Object.values(stockData)}
          selectedStocks={selectedStocks}
          toggleStockSelect={toggleStockSelect}
        />
        <StockChart
          stockData={Object.values(stockData)}
          selectedStocks={selectedStocks}
        />
        <News selectedStocks={selectedStocks} />
        <NotePad />
      </Container>
    </div>
  );
}

export default App;
