import { Menu } from 'antd'
import { NavLink, useLocation } from 'react-router-dom'

const items = [
  { key: '/', label: <NavLink to="/" end className="nav-link">Home</NavLink> },
  { key: '/catalogo', label: <NavLink to="/catalogo" className="nav-link">Catálogo</NavLink> },
  { key: '/nosotros', label: <NavLink to="/nosotros" className="nav-link">Nosotros</NavLink> },
]

export default function Navbar() {
  const location = useLocation()
  // resalta también /catalogo/:id como parte de "Catálogo"
  const selectedKey = location.pathname.startsWith('/catalogo') ? '/catalogo' : location.pathname

  return (
    <Menu
      mode="horizontal"
      selectedKeys={[selectedKey]}
      items={items}
      style={{ position: 'sticky', top: 0, zIndex: 10 }}
    />
  )
}
