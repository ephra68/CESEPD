import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import AuthLayout from '../layouts/AuthLayout';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import ServicesPage from '../pages/ServicesPage';
import ServiceDetailPage from '../features/services/pages/ServiceDetailPage';
import ConsultantsPage from '../pages/ConsultantsPage';
import ConsultantDetailPage from '../features/consultants/pages/ConsultantDetailPage';
import PublicationsPage from '../pages/PublicationsPage';
import PublicationDetailPage from '../features/publications/pages/PublicationDetailPage';
import NewsPage from '../pages/NewsPage';
import NewsDetailPage from '../features/news/pages/NewsDetailPage';
import ProjectsPage from '../pages/ProjectsPage';
import ProjectDetailPage from '../features/projects/pages/ProjectDetailPage';
import TrainingsPage from '../pages/TrainingsPage';
import TrainingDetailPage from '../features/trainings/pages/TrainingDetailPage';
import OpportunitiesPage from '../pages/OpportunitiesPage';
import OpportunityDetailPage from '../features/opportunities/pages/OpportunityDetailPage';
import GalleryPage from '../pages/GalleryPage';
import ContactPage from '../pages/ContactPage';
import LoginPage from '../features/auth/pages/LoginPage';
import DashboardPage from '../features/admin/pages/DashboardPage';
import NotFoundPage from '../pages/NotFoundPage';

export const router = createBrowserRouter([
  // ---- Public routes ----
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'a-propos', element: <AboutPage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'services/:slug', element: <ServiceDetailPage /> },
      { path: 'equipe', element: <ConsultantsPage /> },
      { path: 'equipe/:slug', element: <ConsultantDetailPage /> },
      { path: 'publications', element: <PublicationsPage /> },
      { path: 'publications/:slug', element: <PublicationDetailPage /> },
      { path: 'actualites', element: <NewsPage /> },
      { path: 'actualites/:slug', element: <NewsDetailPage /> },
      { path: 'realisations', element: <ProjectsPage /> },
      { path: 'realisations/:slug', element: <ProjectDetailPage /> },
      { path: 'formations', element: <TrainingsPage /> },
      { path: 'formations/:slug', element: <TrainingDetailPage /> },
      { path: 'opportunites', element: <OpportunitiesPage /> },
      { path: 'opportunites/:slug', element: <OpportunityDetailPage /> },
      { path: 'galerie', element: <GalleryPage /> },
      { path: 'contact', element: <ContactPage /> },
    ],
  },

  // ---- Auth routes ----
  {
    path: '/login',
    element: <AuthLayout />,
    children: [
      { index: true, element: <LoginPage /> },
    ],
  },

  // ---- Admin routes ----
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <Navigate to="/admin/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
    ],
  },

  // ---- 404 ----
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);