export interface TipoPlan {
  id?: number;
  nombre?: string;
  servicios?: Servicio[];
  precio?: number;
  precioConDescuento?: number;
  destino?: PlanDestino;
  categoria: number;
  tipoAfiliacion?: number | null;
  rangoEdad?: number | null;
  horasDiarias?: number | null;
  modalidad?: number | null;
  descripcion?: string | null;
}

export interface Servicio {
  id?: number;
  tipoServicio: TipoServicio;
  cantServicios: number;
}

export interface TipoServicio {
  id?: number;
  nombre?: string;
  precioHora?: number;
}

export enum PlanDestino {
  Cliente = 0,
  Empresa = 1,
}

export const destinoMap: Record<string, PlanDestino> = {
  Cliente: PlanDestino.Cliente,
  Empresa: PlanDestino.Empresa,
};
