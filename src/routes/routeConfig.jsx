/* sessão de rotas públicas */
import { AuthenticatedLayout } from '../components/AuthenticatedLayout'
import { PublicLayout } from '../components/PublicLayout'
import { RouteErrorBoundary } from '../components/RouteErrorBoundary'
import { AnalyticsPage } from '../pages/AnalyticsPage'
 
import { RegisterPage } from '../pages/Register'
import { DashboardPage } from '../pages/DashboardPage'
 
import { LandingPage } from '../pages/LandingPage'
import { LoginPage } from '../pages/LoginPage'
 
import { About } from '../pages/About'
import { NotFoundPage } from '../pages/NotFoundPage'
 
import { RecuperarSenhaPage } from '../pages/RecuperarSenhaPage'
import { RedefinirSenhaPage } from '../pages/RedefinirSenhaPage'
import { TasksPage } from '../pages/TasksPage'
 
import { RequireAuth } from './guards/RequireAuth'
 
const routeConfig = [
    {
        element: <PublicLayout />,
        errorElement: <RouteErrorBoundary />,
        children: [
            { path: '/', element: <LandingPage /> },
            { path: '/login', element:<LoginPage/>},
            { path: '/about', element: <About/> },
            { path: '*', element: <NotFoundPage/>},
            { path: '/Recover-password', element: <RecuperarSenhaPage/>},
            { path: '/redefinir-senha', element: <RedefinirSenhaPage />},
            { path: '/Register', element: <RegisterPage/>}
        ],
    },
    {
        element: <RequireAuth/>,
        errorElement: <RouteErrorBoundary />,
        children:[
            {
                element:<AuthenticatedLayout/>,
                children: [
                    { path: '/dashboard', element: <DashboardPage/>},
                    { path: '/tasks', element:<TasksPage/>},
                    { path: '/analytics', element:<AnalyticsPage/>},
                ],
            },
        ],
    },
]
export { routeConfig }
 