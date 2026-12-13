import guides from './yol-rehberleri.json';

export const guideListPath = 'yol-rehberi/';

export const guideListMeta = {
  title: 'Gaziantep Yol Rehberi | Gümüş Oto Kurtarma',
  description: 'Gaziantep ve çevresi için güzergâh mesafeleri, yol seçenekleri, acil servis bilgileri ve çekici çağırma rehberleri.',
};

export function listGuides() {
  return guides;
}

export function getGuide(slug) {
  return guides.find(guide => guide.slug === slug) ?? null;
}
