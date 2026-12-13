import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SiteHeader } from "@/components/layout/Header";
import { SiteFooter } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { SeoManager } from "@/components/seo/SeoManager";
import { AboutPage } from "@/pages/AboutPage";
import { DiningPage } from "@/pages/DiningPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { StayPage } from "@/pages/StayPage";
import { VisitPage } from "@/pages/VisitPage";

export default function App() {
  return (
    <BrowserRouter>
      <SeoManager />
      <ScrollToTop />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/stay" element={<StayPage />} />
          <Route path="/dining" element={<DiningPage />} />
          <Route path="/visit" element={<VisitPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </BrowserRouter>
  );
}
