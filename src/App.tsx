/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ResearchPage } from './pages/ResearchPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { TeachingPage } from './pages/TeachingPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { ContactPage } from './pages/ContactPage';

function NotFoundPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-24 text-center">
      <p className="font-mono text-[13px] text-[#8C6A28]">404</p>
      <h1 className="mt-3 font-serif text-[40px] font-semibold text-[#172B4D]">
        Page not found
      </h1>
      <p className="mt-4 text-[16px] text-[#525C6D]">
        The requested portfolio page could not be located.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center px-6 py-3 text-[14px] font-medium text-white bg-[#172B4D] rounded-md hover:bg-[#10203B] transition-colors"
      >
        Return Home
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="experience" element={<ExperiencePage />} />
          <Route path="research" element={<ResearchPage />} />
          <Route path="publications" element={<PublicationsPage />} />
          <Route path="teaching" element={<TeachingPage />} />
          <Route path="achievements" element={<AchievementsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
