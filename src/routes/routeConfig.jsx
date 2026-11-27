/**sessão de rotas publicas */
import { AuthenticatedLayout } from "../components/AuthenticatedLayout";
import { PublicLayout } from "../components/PublicLayout";
import { RouteErrorBoundary } from "../components/RoutErrorBoundary";
import { AnalyticsPage } from "../pages/AnalyticsPage";

import { LandingPage } from "../pages/LandingPage";
import { About } from "../pages/About";
import { LoginPage } from "../pages/LoginPage";
import { RegisterPage } from "../pages/Register";
import { DashboardPage } from "../pages/DashboardPage";

import { NotFoundPage } from "../pages/NotFoundPage";
import {RecuperarSenhaPage} from "../pages/RecuperarSenhaPage";
import { TasksPage } from "../pages/TasksPage";
import { RequireAuth } from "./guards/RequireAuth";

/**sessão de rotas privadas */

/**codigo de configuração de rotas */

const routeConfig = [
  {
    element: <PublicLayout/>,
    errorElement: <RouteErrorBoundary />,
    children: [
      /**espaço destinado a implementação das rotas públicas */
      { path: '/', element: <LandingPage /> },
      { path: '/login' , element:<LoginPage/>},
      { path: '/register' , element: <RegisterPage/>},
      { path: '/recuperar-senha', element: <RecuperarSenhaPage/> },
      { path: '/about', element: <About /> },
      { path: '*', element:<NotFoundPage/>},
    ],
  },
  {
element: <RequireAuth />,
errorElement: <RouteErrorBoundary />,
children: [
{
element: <AuthenticatedLayout />,
children: [
  { path: '/dashboard', element: <DashboardPage /> },
  { path: '/tasks', element: <TasksPage/>},
  { path: '/analytics', element: <AnalyticsPage /> },

],
},
],
},
]
export { routeConfig }
