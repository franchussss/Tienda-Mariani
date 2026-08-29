import { Routes, Route } from 'react-router-dom'
import { Layout } from 'antd'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Catalogo from './pages/Catalogo.jsx'
import Detalle from './pages/Detalle.jsx'
import Comentarios from './pages/Comentarios.jsx'
import Nosotros from './pages/Nosotros.jsx'
import NotFound from './pages/NotFound.jsx'

const { Header, Content, Footer } = Layout

export default function App() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#fff', padding: 0 }}>
        <Navbar />
      </Header>
      <Content style={{ padding: '32px 24px', maxWidth: 1100, margin: '0 auto', width: '100%' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/catalogo/:id" element={<Detalle />}>
            <Route path="comentarios" element={<Comentarios />} />
          </Route>
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Content>
      <Footer style={{ textAlign: 'center' }}>Catálogo de Deportes © 2026</Footer>
    </Layout>
  )
}
