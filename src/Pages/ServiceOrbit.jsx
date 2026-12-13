import { useEffect, useState } from 'react';
import { services } from './services';

export default function ServiceOrbit() {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    const updateRotation = () => {
      window.clearInterval(timer);
      if (!preference.matches) {
        timer = window.setInterval(() => setSelected(index => (index + 1) % services.length), 3500);
      }
    };
    updateRotation();
    preference.addEventListener('change', updateRotation);
    return () => {
      preference.removeEventListener('change', updateRotation);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div className="service-orbit" role="group" aria-label="Hizmet ağı">
      <svg className="orbit-lines" viewBox="0 0 600 600" aria-hidden="true">
        <g fill="none" stroke="#55585d">
          <circle cx="300" cy="300" r="100" />
          <circle cx="300" cy="300" r="165" />
          <circle cx="300" cy="300" r="235" />
          <path d="M300 65V535M65 300H535" strokeDasharray="3 8" />
        </g>
        <circle className="orbit-sweep" cx="300" cy="300" r="165" fill="none" stroke="#f8b93e" strokeWidth="3" strokeDasharray="80 957" />
      </svg>
      <div className="orbit-core"><strong>7/24</strong><span>{services[selected].title}</span></div>
      {services.map((service, index) => (
        <button
          className="orbit-node"
          key={service.slug}
          aria-pressed={selected === index}
          type="button"
          onClick={() => setSelected(index)}
        >{service.title}</button>
      ))}
    </div>
  );
}
