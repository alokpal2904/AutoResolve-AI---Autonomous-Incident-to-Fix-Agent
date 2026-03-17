import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/layouts/root-layout";
import { LandingPage } from "./components/pages/landing-page";
import { AuthenticationPage } from "./components/pages/authentication-page";
import { DashboardPage } from "./components/pages/dashboard-page";
import { IncidentsPage } from "./components/pages/incidents-page";
import { CodeAnalysisPage } from "./components/pages/code-analysis-page";
import { FixSuggestionsPage } from "./components/pages/fix-suggestions-page";
import { TestResultsPage } from "./components/pages/test-results-page";
import { ReportsPage } from "./components/pages/reports-page";
import { SettingsPage } from "./components/pages/settings-page";

export const router = createBrowserRouter([
  {
    path: "/",
    index: true,
    Component: LandingPage,
  },
  {
    path: "/auth",
    Component: AuthenticationPage,
  },
  {
    path: "/dashboard",
    Component: RootLayout,
    children: [
      { index: true, Component: DashboardPage },
      { path: "incidents", Component: IncidentsPage },
      { path: "code-analysis", Component: CodeAnalysisPage },
      { path: "fix-suggestions", Component: FixSuggestionsPage },
      { path: "test-results", Component: TestResultsPage },
      { path: "reports", Component: ReportsPage },
      { path: "settings", Component: SettingsPage },
    ],
  },
]);
