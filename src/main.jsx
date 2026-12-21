import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {ThemeProvider} from '../src/ContextApi.jsx'
import 'antd/dist/reset.css';


createRoot(document.getElementById('root')).render(
  <StrictMode>
     <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
