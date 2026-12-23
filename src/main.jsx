import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import 'katex/dist/katex.min.css';
import './styles.css';
import { ProgressProvider } from './lib/progress';
import { startOffline } from './lib/offline';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Modules from './pages/Modules';
import ModulePage from './pages/ModulePage';
import Chapter from './pages/Chapter';
import QuizRunner from './pages/QuizRunner';
import Tutorial from './pages/Tutorial';
import Search from './pages/Search';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';

// Clean URLs (/m/ed/notes/…) so Google can index every page. The build writes a static
// HTML file for each route (scripts/seo.mjs), so hosts need no rewrites.
const BASE = import.meta.env.BASE_URL; // "/" on Netlify, "/<repo>/" on GitHub Pages

// Old links used hash routes (/#/m/ed/notes/…): move them to the clean URL.
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', BASE.replace(/\/$/, '') + window.location.hash.slice(1));
}

startOffline();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ProgressProvider>
      <BrowserRouter basename={BASE.replace(/\/$/, '') || '/'}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="modules" element={<Modules />} />
            <Route path="m/:id" element={<ModulePage />} />
            <Route path="m/:id/:tab" element={<ModulePage />} />
            <Route path="m/:id/notes/:chapter" element={<Chapter />} />
            <Route path="m/:id/quiz/:mode" element={<QuizRunner />} />
            <Route path="m/:id/tutorials/:tut" element={<Tutorial />} />
            <Route path="search" element={<Search />} />
            <Route path="progress" element={<Dashboard />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  </React.StrictMode>
);
