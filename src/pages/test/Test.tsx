// Stranica za proveru jedne sekcije: http://localhost:5173/#/test
// Zameni <Example /> svojom sekcijom (i import iznad).
// Izmene u ovom fajlu NE commituj - pre commita: git restore src/pages/test/Test.tsx
import Example from "@/components/Example/Example";
import "./Test.scss";

const Test = () => {
  return (
    <div className="test-page">
      <div className="test-spacer">prostor iznad sekcije</div>

      <Example />

      <div className="test-spacer">prostor ispod sekcije</div>
    </div>
  );
};

export default Test;
