import { services } from '../Pages/services';
import { about, aboutPath, defaultServicePath, servicePath } from './site';
import { defaultGuidePath, guidePath } from './yol-rehberleri';

export const sitePages = [
  ...services.map(service => ({
    path: servicePath + service.slug + '/',
    title: 'Gaziantep ' + service.title,
    description: service.description,
    metaTitle: service.metaTitle,
    metaDescription: service.metaDescription,
    kind: 'service',
    service,
  })),
  { path: aboutPath, ...about, kind: 'about' },
];

export const legacyPaths = [
  [servicePath, defaultServicePath],
  [guidePath, defaultGuidePath],
  ['hizmet-bolgeleri/', defaultGuidePath],
  ['hizmet-bolgeleri/gaziantep/', defaultGuidePath],
];
