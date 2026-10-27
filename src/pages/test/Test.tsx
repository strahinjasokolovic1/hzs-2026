import Radionice from '@/components/sections/radionice/Radionice';
// ako imaš i OTakmicenju, možeš ih staviti jednu ispod druge:
import OTakmicenju from '@/components/sections/o-takmicenju/OTakmicenju';

const Test = () => {
  return (
    <div style={{ background: '#1a0b2e', minHeight: '100vh', padding: '20px 0' }}>
      {/* <OTakmicenju /> */}
      <Radionice />
    </div>
  );
};

export default Test;
