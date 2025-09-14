import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import MovieDetail from './pages/MovieDetail.jsx'
import RootLayout from './pages/RootLayout.jsx'
import TvShowDetail from './pages/TvShowDetail.jsx'
import ModalProvider from './context/ModalProvider.jsx'
import Search from './pages/Search.jsx'
const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/movie/:id',
        element: <MovieDetail />,
      },
      {
        path: '/tv/:id',
        element: <TvShowDetail />,
      },
      {
        path: '/search',
        element: <Search />,
      },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <ModalProvider>
    <RouterProvider router={router}></RouterProvider>
  </ModalProvider>,
)
