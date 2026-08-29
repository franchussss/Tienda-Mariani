import { Typography } from 'antd'

const { Title, Paragraph } = Typography

export default function Nosotros() {
  return (
    <div>
      <Title level={2}>Quiénes somos</Title>
      <Paragraph style={{ fontSize: 16 }}>
        Somos una tienda de artículos deportivos con los mejores precios del mercado. <h1></h1>
        Tenemos productos para fútbol, running, tenis, básquet, boxeo, ciclismo y más, para que encuentres el equipo que necesitas para entrenar o competir.
      </Paragraph>
    </div>
  )
}
