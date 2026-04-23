import { createBrowserRouter } from "react-router-dom";
import { SiteLayout } from "../components/layout/SiteLayout";
import { HomePage } from "../pages/HomePage";
import { AboutPage } from "../pages/AboutPage";
import { ContactPage } from "../pages/ContactPage";
import { DocumentsPage } from "../pages/DocumentsPage";
import { MilestonesPage } from "../pages/MilestonesPage";
import { PresentationPage } from "../pages/PresentationsPage";
import { ProjectScopePage } from "../pages/ProjectScopePage";
import { PublicationPage } from "../pages/PublicationPage";
import { ReferencesPage } from "../pages/ReferencesPage";

export const routes = [
  {
    path: "/",
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "project-scope", element: <ProjectScopePage /> },
      { path: "milestones", element: <MilestonesPage /> },
      { path: "documents", element: <DocumentsPage /> },
      { path: "presentations", element: <PresentationPage /> },
      { path: "publication", element: <PublicationPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "references", element: <ReferencesPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes, {
  future: {
    v7_startTransition: true,
  },
});
