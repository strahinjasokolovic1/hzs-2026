import { lazy, Suspense } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import Layout from '@/components/-layout/Layout';
import Main from '@/pages/main/Main';
import Test from '@/pages/test/Test';
import { SECTION_ROUTES } from '@/routes/sectionRoutes';
import { loadIgrica } from '@/routes/igrica';
import './App.scss';

const Prijava = lazy(() => import('@/components/sections/prijava/Prijava'));

// Igrica je poseban deo koda: preuzima se tek kad se otvori /#/igrica.
const Igrica = lazy(loadIgrica);

const App = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/test" element={<Test />} />
        <Route
          path="/igrica"
          element={
            <Suspense fallback={<div style={{ position: 'fixed', inset: 0, background: '#1C160D' }} />}>
              <Igrica />
            </Suspense>
          }
        />
        <Route element={<Layout />}>
          {SECTION_ROUTES.filter(({ path }) => path !== '/prijava').map(
            ({ path }) => (
              <Route key={path} path={path} element={<Main />} />
            ),
          )}
          {/* Prijave su zatvorene: stranica prikazuje samo poruku (vidi APPLICATIONS_CLOSED u Prijava.tsx). */}
          <Route
            path="/prijava"
            element={
              <Suspense fallback={null}>
                <Prijava />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
