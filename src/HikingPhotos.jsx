import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import banffForest from './assets/hiking/banff-forest.jpg';
import banffNorquay from './assets/hiking/banff-norquay.jpg';
import banffSulphur from './assets/hiking/banff-sulphur.jpg';
import grandCanyon from './assets/hiking/grand-canyon.jpg';
import lakeTahoe from './assets/hiking/lake-tahoe.jpg';
import missionPeak from './assets/hiking/mission-peak.jpg';
import watkinsGlen from './assets/hiking/watkins-glen.jpg';

// Two hand-arranged columns: mixing tall and wide shots keeps the edges staggered
const COLUMNS = [
  [
    { src: grandCanyon, location: 'Grand Canyon West, Arizona', year: '2026', width: 1350, height: 1800 },
    { src: missionPeak, location: 'Mission Peak, California', year: '2026', width: 1800, height: 1350 },
    { src: banffNorquay, location: 'Mount Norquay, Banff', year: '2025', width: 1350, height: 1800 },
  ],
  [
    { src: banffForest, location: 'Banff, Alberta', year: '2025', width: 1800, height: 1350 },
    { src: watkinsGlen, location: 'Watkins Glen, New York', year: '2026', width: 1350, height: 1800 },
    { src: lakeTahoe, location: 'Lake Tahoe, Nevada', year: '2026', width: 1800, height: 1350 },
    { src: banffSulphur, location: 'Sulphur Mountain, Banff', year: '2025', width: 1800, height: 1350 },
  ],
];

export default function HikingPhotos() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const dotted = { textDecoration: 'underline', textDecorationStyle: 'dotted', textDecorationColor: '#BBBBBB', textDecorationThickness: '2px', textUnderlineOffset: '5px' };
  const crumb = { color: hovered ? '#2F7BFF' : '#555555', transition: 'color 0.15s' };

  return (
    <div style={{ maxWidth: '880px', margin: '0 auto', padding: '40px 24px 80px', fontFamily: "'TWK Lausanne', 'ABC Diatype', 'Inter', sans-serif", fontWeight: 300 }}>
      <button
        onClick={() => navigate('/about')}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', padding: 0, marginBottom: '40px', cursor: 'none', fontFamily: 'inherit', fontSize: '17px', fontWeight: 300 }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ ...crumb, color: hovered ? '#2F7BFF' : '#AAAAAA', flexShrink: 0, marginTop: '-1.5px' }}>
          <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span style={{ ...crumb, ...dotted }}>About</span>
        <span style={{ color: '#AAAAAA', margin: '0 2px' }}>/</span>
        <span style={{ color: '#555555', ...dotted }}>Hiking Photos</span>
      </button>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '4px 16px', marginBottom: '20px', fontSize: '17px', lineHeight: 1.55, color: '#8a8a8a' }}>
        <span>Recent Hikes &amp; Visits</span>
        <span>Last Updated: <span style={{ color: '#3a3a3a' }}>August 2026</span></span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '24px 16px' }}>
        {COLUMNS.map((column, i) => (
          <div key={i} style={{ flex: '1 1 280px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {column.map(({ src, location, year, width, height }) => (
              <figure key={src} style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <img src={src} alt={`${location}, ${year}`} width={width} height={height} decoding="async" style={{ display: 'block', width: '100%', height: 'auto', filter: 'saturate(1.3) contrast(1.06)' }} />
                <figcaption style={{ fontSize: '17px' }}>
                  <span style={{ color: '#3a3a3a' }}>{location}</span>
                  <span style={{ color: '#cccccc' }}>&nbsp;&nbsp;/&nbsp;&nbsp;</span>
                  <span style={{ color: '#888888' }}>{year}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
