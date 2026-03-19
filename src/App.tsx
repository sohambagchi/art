import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Sculptures from './pages/Sculptures'
import Paintings from './pages/Paintings'
import Digital from './pages/Digital'
import Stage from './pages/Stage'
import Screen from './pages/Screen'
import StageDetail from './pages/StageDetail'
import ScreenDetail from './pages/ScreenDetail'
import SculptureDetail from './pages/SculptureDetail'
import PaintingDetail from './pages/PaintingDetail'
import Contact from './pages/Contact'

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Layout>
        <Home />
      </Layout>
    ),
  },
  {
    path: "/sculptures",
    element: (
      <Layout>
        <Sculptures />
      </Layout>
    ),
  },
  {
    path: "/sculptures/:slug",
    element: (
      <Layout>
        <SculptureDetail />
      </Layout>
    ),
  },
  {
    path: "/paintings",
    element: (
      <Layout>
        <Paintings />
      </Layout>
    ),
  },
  {
    path: "/paintings/:slug",
    element: (
      <Layout>
        <PaintingDetail />
      </Layout>
    ),
  },
  {
    path: "/digital",
    element: (
      <Layout>
        <Digital />
      </Layout>
    ),
  },
  {
    path: "/stage",
    element: (
      <Layout>
        <Stage />
      </Layout>
    ),
  },
  {
    path: "/stage/:slug",
    element: (
      <Layout>
        <StageDetail />
      </Layout>
    ),
  },
  {
    path: "/screen",
    element: (
      <Layout>
        <Screen />
      </Layout>
    ),
  },
  {
    path: "/screen/:slug",
    element: (
      <Layout>
        <ScreenDetail />
      </Layout>
    ),
  },
  {
    path: "/contact",
    element: (
      <Layout>
        <Contact />
      </Layout>
    ),
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
