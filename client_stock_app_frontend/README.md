# Real-Time Stock Price Streaming Application Front-end

This front-end application provides a comprehensive platform for users to monitor and analyze real-time stock prices. It utilizes WebSocket for live data streaming and offers various features for an enhanced user experience.

## Features
- **Real-Time Data Streaming**: Leverages WebSocket technology to stream stock prices in real time, ensuring that users have access to the latest market data without needing to refresh the page.
- **Dynamic Stock Selection**: Users can dynamically select or deselect stocks to monitor, customizing the display to show only the stocks they are interested in.
- **Stock Price Visualization**: Incorporates a graphical representation of selected stocks, allowing users to visually compare stock performance through a responsive chart.
- **Latest News Updates**: Fetches and displays the latest news related to selected stocks using `axios`, keeping users informed about significant market events and announcements.
- **Note-taking Capability**: Includes a notepad for users to jot down observations, strategies, or reminders, enhancing the analytical experience. (Expandable to Real-Time Chat Functionality)

## Prerequisites

- Node.js and npm: Ensure you have Node.js installed.
- React Scripts: Version 5 or higher.
- Styled Components: Version 6 or higher.
- TypeScript: Version 4 or higher.

## Getting Started

1. Install the dependencies:

npm install

2. Start the frontend server:

npm start

The server will start running on `http://localhost:3000`.

## Usage

- Upon accessing the main page, you'll see the connection status indicating whether the real-time data streaming is active.
- Select or deselect stocks from the list to customize your view.
- Monitor the real-time prices of your selected stocks along with their latest news updates in the designated sections.
- Utilize the notepad to record any relevant information or insights.

## Technologies Used

- React: Used as the frontend framework.
- Websockets: Used for real-time data streaming.
- styled-components: Used for styling with the styled-components library.
- Chart.js and react-chartjs-2: For data visualization and charting.
- Axios: For making HTTP requests to fetch the latest news related to selected stocks.

## Backend Updates
I've updated the `server.ts` file in the backend for improved frontend compatibility. 