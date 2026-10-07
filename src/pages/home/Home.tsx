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

const Home = () => {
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
