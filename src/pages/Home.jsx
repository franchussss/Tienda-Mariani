import { Typography, Button } from 'antd'
import { Link } from 'react-router-dom'

const { Title, Paragraph } = Typography

export default function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: 40 }}>
      <Title>Catálogo de Deportes</Title>
      <Paragraph style={{ fontSize: 16, maxWidth: 600, margin: '0 auto 24px' }}>
        Un catálogo simple con artículos deportivos de distintas disciplinas: fútbol, running, tenis, básquet, boxeo, ciclismo y más...
      </Paragraph>
      <Link to="/catalogo">
        <Button type="primary" size="large">Ver catálogo</Button>
      </Link>
    </div>
  )
}
