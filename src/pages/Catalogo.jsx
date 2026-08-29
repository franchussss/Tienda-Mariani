import { Row, Col, Card, Input, Typography } from 'antd'
import { Link, useSearchParams } from 'react-router-dom'
import productos from '../data.js'

const { Title } = Typography
const { Meta } = Card

export default function Catalogo() {
  const [searchParams, setSearchParams] = useSearchParams()
  const buscar = searchParams.get('buscar') || ''

  const filtrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(buscar.toLowerCase())
  )

  const handleBuscar = (e) => {
    const valor = e.target.value
    if (valor) {
      setSearchParams({ buscar: valor })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div>
      <Title level={2}>Catálogo</Title>
      <Input.Search
        placeholder="Buscar producto por nombre..."
        value={buscar}
        onChange={handleBuscar}
        allowClear
        style={{ maxWidth: 400, marginBottom: 24 }}
      />
      <Row gutter={[16, 16]}>
        {filtrados.map((p) => (
          <Col xs={24} sm={12} md={8} key={p.id}>
            <Link to={`/catalogo/${p.id}`}>
              <Card
                hoverable
                cover={<img alt={p.nombre} src={p.imagen} style={{ height: 180, objectFit: 'cover' }} />}
              >
                <Meta title={p.nombre} description={p.descripcion.slice(0, 60) + '...'} />
              </Card>
            </Link>
          </Col>
        ))}
        {filtrados.length === 0 && <p>No se encontraron productos para "{buscar}".</p>}
      </Row>
    </div>
  )
}
