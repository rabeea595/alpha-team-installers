import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useScrollToTopOnRoute } from '@/src/hooks/useScrollTop';
import { Header } from '@/src/components/Header';
import { Footer } from '@/src/components/Footer';
import { FloatingActions } from '@/src/components/FloatingActions';
import { HomePage } from '@/src/pages/HomePage';
import { AboutPage } from '@/src/pages/AboutPage';
import { ServicesHubPage } from '@/src/pages/ServicesHubPage';
import { ServiceDetailPage } from '@/src/pages/ServiceDetailPage';
import { ServiceAreasHubPage } from '@/src/pages/ServiceAreasHubPage';
import { CityDetailPage } from '@/src/pages/CityDetailPage';
import { GalleryPage } from '@/src/pages/GalleryPage';
import { BlogIndexPage } from '@/src/pages/BlogIndexPage';
import { BlogPostPage } from '@/src/pages/BlogPostPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { AdminPage } from '@/src/pages/AdminPage';
import { NotFoundPage } from '@/src/pages/NotFoundPage';

function AppLayout() {
  useScrollToTopOnRoute();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#162235]">
      <Header />
      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/about-us/" element={<AboutPage />} />
          <Route path="/services" element={<ServicesHubPage />} />
          <Route path="/services/" element={<ServicesHubPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/services/:slug/" element={<ServiceDetailPage />} />
          <Route path="/service-areas" element={<ServiceAreasHubPage />} />
          <Route path="/service-areas/" element={<ServiceAreasHubPage />} />
          <Route path="/service-areas/:slug" element={<CityDetailPage />} />
          <Route path="/service-areas/:slug/" element={<CityDetailPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/gallery/" element={<GalleryPage />} />
          <Route path="/blog" element={<BlogIndexPage />} />
          <Route path="/blog/" element={<BlogIndexPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/blog/:slug/" element={<BlogPostPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/contact-us/" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
