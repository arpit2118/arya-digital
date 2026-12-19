import { lazy } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home'
import { routes } from './data/site'

// Secondary routes are split into their own chunks.
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const OurWork = lazy(() => import('./pages/OurWork'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: routes.home, element: <Home /> },
      { path: routes.about, element: <About /> },
      { path: routes.services, element: <Services /> },
      { path: routes.work, element: <OurWork /> },
      { path: `${routes.work}/:slug`, element: <ProjectDetail /> },
      { path: routes.contact, element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return (
    // `strict` ensures only the lightweight `m` components are used.
    <LazyMotion features={domAnimation} strict>
      {/* Honour the OS "reduce motion" setting for every animation. */}
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </LazyMotion>
  )
}
