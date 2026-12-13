import { useLoaderData } from 'react-router-dom';
import NotFoundPage from './NotFoundPage';
import { renderGuideDetail, renderGuideList } from './RoadGuidePages';

export function RoadGuideListPage() {
  return renderGuideList(useLoaderData(), import.meta.env.BASE_URL);
}

export function RoadGuideDetailPage() {
  const guide = useLoaderData();
  return guide ? renderGuideDetail(guide, import.meta.env.BASE_URL) : <NotFoundPage />;
}
