import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './styles.css'
import App from './App'
import Home from './pages/Home'
import Impact from './pages/Impact'
import Observability from './pages/Observability'
import ErpStudy from './pages/ErpStudy'
import Project from './pages/Project'
import TravelSection from './components/TravelSection'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'case-studies/erp-scalability', element: <ErpStudy /> },
      { path: 'impact', element: <Impact /> },
      { path: 'case-studies/enterprise-observability', element: <Observability /> },
      { path: 'travel', element: <main><TravelSection /></main> },
      { path: 'project/:slug', element: <Project /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
