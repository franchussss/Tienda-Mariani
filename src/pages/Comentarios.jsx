import { List, Typography, Empty } from 'antd'
import { useParams } from 'react-router-dom'

const { Title } = Typography

const comentariosPorProducto = {
  1: [
    'Excelente pelota, buen picado y aguanta bien los pique en cancha de tierra.',
    'A las pocas semanas de uso se empezó a pelar la superficie, esperaba más durabilidad.',
  ],
  2: [
    'Muy cómodas para correr, la amortiguación se nota desde el primer uso.',
    'Son caras para lo que ofrecen, hay otras opciones más baratas con parecida amortiguación.',
  ],
  3: [
    'Raqueta muy equilibrada, se siente el control en los golpes de fondo.',
    'Es bastante pesada si venís de una raqueta de principiante, cuesta acostumbrarse.',
  ],
  4: [
    'El agarre es buenísimo incluso jugando afuera, se nota la calidad del cuero sintético.',
    'En cancha techada rebota distinto a lo que esperaba, tarda en acostumbrarse.',
  ],
  5: [
    'Buen acolchado para entrenar en bolsa, protege bien los nudillos.',
    'El velcro se empezó a gastar rápido y ya no cierra tan firme como al principio.',
  ],
  6: [
    'La suspensión absorbe muy bien los pozos del sendero, anduve varias rutas sin problema.',
    'El cambio de marchas viene un poco duro de fábrica, hay que llevarla a ajustar.',
  ],
  7: [
    'Práctica para entrenar en casa, el sistema de ajuste de peso es rápido de usar.',
    'El mecanismo de traba hace ruido y al principio cuesta entender cómo cambiar el peso.',
  ],
  8: [
    'Liviano y ventilado, ni lo siento puesto en salidas largas.',
    'La talla queda algo justa, conviene probárselo antes de comprar.',
  ],
  9: [
    'Buen agarre para pases, se nota la diferencia con una pelota común.',
    'Pierde un poco de forma después de varios partidos a la intemperie.',
  ],
  10: [
    'Buen balance entre potencia y control, ideal para principiantes que están mejorando.',
    'Para jugadores más avanzados se queda corta en potencia.',
  ],
}

export default function Comentarios() {
  const { id } = useParams()
  const comentarios = comentariosPorProducto[id] || []

  return (
    <div>
      <Title level={4}>Comentarios (producto #{id})</Title>
      {comentarios.length > 0 ? (
        <List
          bordered
          dataSource={comentarios}
          renderItem={(item) => <List.Item>{item}</List.Item>}
        />
      ) : (
        <Empty description="Todavía no hay comentarios para este producto" />
      )}
    </div>
  )
}
