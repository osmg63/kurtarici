import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import NotFoundPage from './Pages/NotFoundPage';
import App from './Pages/App';
import { RoadGuideDetailPage, RoadGuideListPage } from './Pages/RoadGuideRoutes';
import { getGuide, guideListPath, listGuides } from './data/yol-rehberleri';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,

  },
  {
    path: '/' + guideListPath,
    loader: listGuides,
    element: <RoadGuideListPage />,
  },
  {
    path: '/' + guideListPath + ':slug/',
    loader: ({ params }) => getGuide(params.slug),
    element: <RoadGuideDetailPage />,
  },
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
