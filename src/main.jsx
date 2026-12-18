import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import App from './App.jsx';

import Cadastro from './pages/Cadastro/Cadastro';
import Clima from './pages/Clima/Clima';
import Home from './pages/Home/Home';
import PostDetalhe from './pages/PostDetalhe/PostDetalhe';
import Posts from './pages/Posts/Posts';

import './index.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'cadastro',
        element: <Cadastro />
      },
      {
        path: 'clima',
        element: <Clima />
      },
      {
        path: 'posts',
        element: <Posts />
      },
      {
        path: 'posts/:id',
        element: <PostDetalhe />
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);