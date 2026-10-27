import { useState, useEffect } from 'react';
import './Radionice.scss';

import zelProzor from '@/assets/radionice/prozori/zel.png';
import ljubProzor from '@/assets/radionice/prozori/ljub.png';
import svtzelProzor from '@/assets/radionice/prozori/svtzel.png';
import svtljubProzor from '@/assets/radionice/prozori/svtljub.png';

import naslovImg from '@/assets/radionice/radionice naslov.png';

// 1. Normalne kapsule
import z1Kaps from '@/assets/radionice/kapsula/z1-kaps.png';
import lj1Kaps from '@/assets/radionice/kapsula/lj1-kaps.png';
import lj2Kaps from '@/assets/radionice/kapsula/lj2-kaps.png';
import z2Kaps from '@/assets/radionice/kapsula/z2-kaps.png';

// 2. Hover (slomljene) kapsule
import z1Slom from '@/assets/radionice/kaps-slom/z1-slom.png';
import lj1Slom from '@/assets/radionice/kaps-slom/lj1-slom.png';
import lj2Slom from '@/assets/radionice/kaps-slom/lj2-slom.png';
import z2Slom from '@/assets/radionice/kaps-slom/z2-slom.png';

// 3. Tekst blokovi ispod kapsula
import z1Text from '@/assets/radionice/kaps-radionice/z1.png';
import lj1Text from '@/assets/radionice/kaps-radionice/lj1.png';
import lj2Text from '@/assets/radionice/kaps-radionice/lj2.png';
import z2Text from '@/assets/radionice/kaps-radionice/z2.png';

const Radionice = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeModal, setActiveModal] = useState<number | null>(null);

  const radioniceData = [
    { id: 1, normal: z1Kaps, hover: z1Slom, text: z1Text, label: 'RADIONICA 1', prozor: svtzelProzor },
    { id: 2, normal: lj1Kaps, hover: lj1Slom, text: lj1Text, label: 'RADIONICA 2', prozor: svtljubProzor },
    { id: 3, normal: lj2Kaps, hover: lj2Slom, text: lj2Text, label: 'RADIONICA 3', prozor: ljubProzor },
    { id: 4, normal: z2Kaps, hover: z2Slom, text: z2Text, label: 'RADIONICA 4', prozor: zelProzor },
  ];

  // Zatvaranje modala na ESC taster
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section className="radionice" id="radionice">
      <div className="radionice__container">
        <img src={naslovImg} alt="Radionice" className="radionice__title-img" />

        <div className="radionice__grid">
          {radioniceData.map((item, index) => (
            <div
              key={item.id}
              className="radionice__item"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setActiveModal(item.id)}
            >
              <div className="radionice__capsule-box">
                <img
                  src={hoveredIndex === index ? item.hover : item.normal}
                  alt={`Radionica ${item.id}`}
                  className="radionice__capsule-img"
                />
              </div>

              <div className="radionice__text-box">
                <img
                  src={item.text}
                  alt={`Radionica ${item.id} pozadina`}
                  className="radionice__text-img"
                />
                <span className="radionice__label-text">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeModal !== null && (
        <div className="radionice__modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="radionice__modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="radionice__modal-close" onClick={() => setActiveModal(null)}>
              ✕
            </button>
            <img
              src={radioniceData[activeModal - 1].prozor}
              alt={`Prozor radionice ${activeModal}`}
              className="radionice__modal-img"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Radionice;