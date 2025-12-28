import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { WagmiProvider, createConfig, http } from 'wagmi'
import { polygonAmoy } from 'wagmi/chains'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConnectKitProvider, getDefaultConfig } from 'connectkit'
import { UserProvider } from './context/UserContext'


// --- CONFIG ---
// PASTE YOUR ARBITER ADDRESS (from .env)
const ARBITER_ADDRESS = "0x9a0e803ef6fd3cebf6e14cdd342a3d7575220fc9"; 
// PASTE YOUR WALLETCONNECT ID
const walletConnectProjectId = '2b1854a5c13fef56fb5938c8d79d3d19';
// PASTE YOUR ALCHEMY KEY
const alchemyId = 'ByBN0vo_mkRrocG6FyFW-';

const config = createConfig(
  getDefaultConfig({
    appName: 'Delance',
    walletConnectProjectId: walletConnectProjectId,
    chains: [polygonAmoy],
    transports: {
      [polygonAmoy.id]: http(`https://polygon-amoy.g.alchemy.com/v2/${alchemyId}`),
    },
  })
)
const queryClient = new QueryClient()

// Make arbiter address available to all components
export const AppContext = React.createContext({ ARBITER_ADDRESS });

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <ConnectKitProvider>
          <AppContext.Provider value={{ ARBITER_ADDRESS }}>
            <BrowserRouter>
              <UserProvider>
                <App />
              </UserProvider>
            </BrowserRouter>
          </AppContext.Provider>
        </ConnectKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>,
)