import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import NotFoundPage from './Pages/NotFoundPage';
import App from './Pages/App';
import { RoadGuideDetailPage } from './Pages/RoadGuideRoutes';
import { getGuide, guidePath } from './data/yol-rehberleri';
import { legacyPaths, sitePages } from './data/site-pages';
import { renderSitePage } from './Pages/InteriorPages';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,

  },
  {
    path: '/' + guidePath + ':slug/',
    loader: ({ params }) => getGuide(params.slug),
    element: <RoadGuideDetailPage />,
  },
  ...sitePages.map(page => ({
    path: '/' + page.path,
    element: renderSitePage(page, import.meta.env.BASE_URL),
  })),
  ...legacyPaths.map(([path, target]) => ({
    path: '/' + path,
    element: <Navigate to={'/' + target} replace />,
  })),
  {
    path: '*',
    element: <NotFoundPage />,
  },
], { basename: import.meta.env.BASE_URL });
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
