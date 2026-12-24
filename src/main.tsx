import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom';
import LoadingSkeleton from './Components/LoadingSkeleton/LoadingSkeleton.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<LoadingSkeleton />}>
        <App />
      </Suspense>
    </BrowserRouter>
  </StrictMode>
);