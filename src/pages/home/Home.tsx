import { useEffect } from 'react';
import Naslovna from '@/components/sections/naslovna/Naslovna';
import OTakmicenju from '@/components/sections/o-takmicenju/OTakmicenju';
import Nagrade from '@/components/sections/nagrade/Nagrade';
import Agenda from '@/components/sections/agenda/Agenda';
import Radionice from '@/components/sections/radionice/Radionice';
import Pitanja from '@/components/sections/pitanja/Pitanja';
import Tim from '@/components/sections/tim/Tim';
import Partneri from '@/components/sections/partneri/Partneri';
import Pravilnik from '@/components/sections/pravilnik/Pravilnik';
import Footer from '@/components/shared/footer/Footer';
import { observeVisibility } from '@/utils/observeVisibility';

const Home = () => {
  // Sekcije van ekrana dobiju data-offscreen, pa im CSS animacije stoje (vidi index.scss):
  // browser ne racuna stotine animacija koje se ionako ne vide.
  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>('main section, section[id], footer');
    const cleanups = [...blocks].map((block) =>
      observeVisibility(block, (isVisible) => {
        block.toggleAttribute('data-offscreen', !isVisible);
      }),
    );
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <>
      <Naslovna />
      <OTakmicenju />
      <Nagrade />
      <Agenda />
      <Radionice />
      <Pitanja />
      <Tim />
      <Partneri />
      <Pravilnik />
      <Footer />
    </>
  );
};

export default Home;
