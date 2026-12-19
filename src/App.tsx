import { Outlet, Route, Routes } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { ScrollProgress } from "./components/ScrollProgress";
import { useI18n } from "./i18n/I18nProvider";
import { useScrollReveal } from "./lib/reveal";
import { CaseStudy } from "./pages/CaseStudy";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Resume } from "./pages/Resume";

function Layout() {
  const { t } = useI18n();
  useScrollReveal();
  return (
    <>
      <ScrollProgress />
      <a href="#conteudo" className="skip-link">
        {t.a11y.skip}
      </a>
      <span id="top" />
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projetos/:slug" element={<CaseStudy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="curriculo" element={<Resume />} />
    </Routes>
  );
}
