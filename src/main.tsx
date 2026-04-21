import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Productcrud from './Productcrud.tsx';
import Home from './Home.tsx';

let allrouter = createBrowserRouter([

  {
    path: '/',
    element: <Home />
  },
  {
    path: 'Productcrud',
    element: <Productcrud />
  }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={allrouter} />
  </StrictMode>,
)


