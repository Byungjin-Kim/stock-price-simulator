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

// Header container with an institutional dark theme gradient
const Header = styled.header`
  background: linear-gradient(180deg, #0f172a 0%, #090d16 100%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding: 14px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #f1f5f9;
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const Subtitle = styled.span`
  font-size: 0.65rem;
  letter-spacing: 0.12em;
  color: #64748b;
  font-weight: 700;
  display: block;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 6px 12px;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #cbd5e1;
`;

// Live connection pulse indicator reflecting active streaming state
const StatusDot = styled.span<{ $connected: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${(props) => (props.$connected ? '#10b981' : '#ef4444')};
  box-shadow: 0 0 8px ${(props) => (props.$connected ? '#10b981' : '#ef4444')};
  display: inline-block;
`;

// Gradient typography for the primary branding title
const BrandTitle = styled.h1`
  margin: 0;
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  background: linear-gradient(180deg, #ffffff 30%, #94a3b8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
`;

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
        <HeaderLeft>
          <div>
            <BrandTitle>NEXUS TERMINAL</BrandTitle>
            <Subtitle>INSTITUTIONAL REAL-TIME MARKET INTELLIGENCE</Subtitle>
          </div>
        </HeaderLeft>

        <HeaderRight>
          <Badge>
            <StatusDot $connected={check === 'Connected'} />
            <span>{check === 'Connected' ? 'NYSE: STREAMING' : 'DISCONNECTED'}</span>
          </Badge>
          <Badge style={{ color: '#38bdf8' }}>
            ⚡ 14ms WS Latency
          </Badge>
          <Badge style={{ fontFamily: 'monospace' }}>
            {currentTime}
          </Badge>
        </HeaderRight>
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
