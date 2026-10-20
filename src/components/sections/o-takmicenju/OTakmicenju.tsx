import './OTakmicenju.scss';

import naslovImg from '@/assets/o-takmicenju/otakm-naslov.png';
import desktopFrame from '@/assets/o-takmicenju/desktop.png';
import mobileFrame from '@/assets/o-takmicenju/mobile.png';

const OTakmicenju = () => {
  return (
    <section id="o-takmicenju" className="o-takmicenju">
      <div className="o-takmicenju__container">
        {/* Slika naslova iznad */}
        <img
          src={naslovImg}
          alt="O Takmičenju"
          className="o-takmicenju__title-img"
        />

        {/* Kontejner koji drži sliku okvira i tekst tačno preko nje */}
        <div className="o-takmicenju__frame-container">
          <img
            src={desktopFrame}
            alt="Okvir desktop"
            className="o-takmicenju__frame o-takmicenju__frame--desktop"
          />
          <img
            src={mobileFrame}
            alt="Okvir mobile"
            className="o-takmicenju__frame o-takmicenju__frame--mobile"
          />

          {/* Tekst koji stoji unutar sive površine rama */}
          <div className="o-takmicenju__text-box">
            <p>
              Hakaton je intenzivno 24-časovno timsko takmičenje u kom
              učesnici razvijaju inovativna softverska rešenja na zadatu temu.
              Cilj je da timovi prođu kroz ceo proces – od početne ideje i
              dizajna, preko kodiranja, pa sve do finalne prezentacije projekta
              pred stručnim žirijem. Takmičarima su tokom celog trajanja događaja
              obezbeđeni mentori, hrana, osveženje i prostor za rad. Prijavi
              se sa svojim timom i osvoji vredne nagrade!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OTakmicenju;