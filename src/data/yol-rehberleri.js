import guides from './yol-rehberleri.json';

export const guidePath = 'yol-rehberi/';
export const defaultGuidePath = guidePath + 'gaziantep-nizip/';
export const guideNavLabel = 'Hizmet Bölgeleri';

export function listGuides() {
  return guides;
}

export function getGuide(slug) {
  return guides.find(guide => guide.slug === slug) ?? null;
}
