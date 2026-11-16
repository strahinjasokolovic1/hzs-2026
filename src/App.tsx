import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from '@/components/-layout/Layout';
import Main from '@/pages/main/Main';
import Test from '@/pages/test/Test';
import { SECTION_ROUTES } from '@/routes/sectionRoutes';
import './App.scss';

const App = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/test" element={<Test />} />
        <Route element={<Layout />}>
          {SECTION_ROUTES.filter(({ path }) => path !== '/prijava').map(
            ({ path }) => (
              <Route key={path} path={path} element={<Main />} />
            ),
          )}
          {/* Prijave su zatvorene: /prijava vraca na naslovnu. */}
          <Route path="/prijava" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
