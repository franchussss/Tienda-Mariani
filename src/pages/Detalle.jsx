import { Typography, Button, Result, Image, Space } from 'antd'
import { useParams, useNavigate, Link, Outlet } from 'react-router-dom'
import productos from '../data.js'

const { Title, Paragraph } = Typography

export default function Detalle() {
  const { id } = useParams()
  const navigate = useNavigate()
  const producto = productos.find((p) => p.id === Number(id))

  if (!producto) {
    return (
      <Result
        status="404"
        title="Elemento no encontrado"
        subTitle={`No existe ningún producto con el id "${id}".`}
        extra={
          <Button type="primary" onClick={() => navigate('/catalogo')}>
            Volver al catálogo
          </Button>
        }
      />
    )
  }

  return (
    <div>
      <Button onClick={() => navigate('/catalogo')} style={{ marginBottom: 16 }}>
        ← Volver al catálogo
      </Button>
      <Image src={producto.imagen} alt={producto.nombre} width={400} style={{ borderRadius: 8 }} />
      <Title level={2}>{producto.nombre}</Title>
      <Paragraph style={{ fontSize: 16 }}>{producto.descripcion}</Paragraph>
      <Paragraph style={{ fontSize: 16 }}>
        <strong>Marca:</strong> {producto.marca}
      </Paragraph>

      <Space>
        <Link to="comentarios">Ver comentarios</Link>
      </Space>

      <div style={{ marginTop: 16 }}>
        <Outlet />
      </div>
    </div>
  )
}
