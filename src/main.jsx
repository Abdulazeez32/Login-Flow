import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Provider } from "react-redux";
import { store } from "./app/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from './App.jsx'
import Pract from './Pract.jsx';
import App6 from './Prac1.jsx';
import InputFocus from './Practice.jsx';
import Addusers from './pages/Addusers.jsx';
import { BrowserRouter } from 'react-router-dom';
const queryClient = new QueryClient();
createRoot(document.getElementById('root')).render(
<StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
       
         <App /> 
        
      </QueryClientProvider>
    </Provider>
    </StrictMode>,
  );

