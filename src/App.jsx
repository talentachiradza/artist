import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import Layout from '@/components/Layout';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ArtistsPage from '@/pages/ArtistsPage';
import AchievementsPage from '@/pages/AchievementsPage';
import LeadershipPage from '@/pages/LeadershipPage';
import SupportPage from '@/pages/SupportPage';
import ContactPage from '@/pages/ContactPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'artists', element: <ArtistsPage /> },
      { path: 'achievements', element: <AchievementsPage /> },
      { path: 'leadership', element: <LeadershipPage /> },
      { path: 'support', element: <SupportPage /> },
      { path: 'contact', element: <ContactPage /> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  );
}

export default App;