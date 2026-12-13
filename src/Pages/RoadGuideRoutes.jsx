import { useLoaderData } from 'react-router-dom';
import NotFoundPage from './NotFoundPage';
import { renderGuideDetail } from './RoadGuidePages';

export function RoadGuideDetailPage() {
  const guide = useLoaderData();
  return guide ? renderGuideDetail(guide, import.meta.env.BASE_URL) : <NotFoundPage />;
}
