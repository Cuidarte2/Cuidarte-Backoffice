'use client';
import { Chip, Tooltip } from '@mui/material';

type Estado = 'Vigente' | 'Por vencer' | 'Vencida';

const COLORES = {
  'Vigente': 'success',
  'Por vencer': 'warning',
  'Vencida': 'error',
} as const;

type Props = {
  fechaFin?: string | Date | null;
  diasAviso?: number;
  size?: 'small' | 'medium';
};

// Convierte string "2026-10-31" o Date a fecha local (evita el desfase de UTC)
function parseFechaLocal(valor: string | Date): Date {
  if (valor instanceof Date) {
    return new Date(valor.getFullYear(), valor.getMonth(), valor.getDate());
  }
  const [y, m, d] = valor.split('T')[0].split('-').map(Number);
  return new Date(y, m - 1, d);
}

function calcular(fechaFin: string | Date, diasAviso: number) {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const dias = Math.round(
    (parseFechaLocal(fechaFin).getTime() - hoy.getTime()) / 86400000
  );

  let estado: Estado = 'Vigente';
  if (dias < 0) estado = 'Vencida';
  else if (dias <= diasAviso) estado = 'Por vencer';

  return { estado, dias };
}

export default function EstadoSuscripcion({
  fechaFin,
  diasAviso = 7,
  size = 'small',
}: Props) {
  if (!fechaFin) {
    return <Chip label="Sin suscripción" size={size} variant="outlined" />;
  }

  const { estado, dias } = calcular(fechaFin, diasAviso);

  const detalle =
    dias < 0
      ? `Venció hace ${-dias} día(s)`
      : dias === 0
      ? 'Vence hoy'
      : `Vence en ${dias} día(s)`;

  return (
    <Tooltip title={detalle}>
      <Chip label={estado} color={COLORES[estado]} size={size} />
    </Tooltip>
  );
}