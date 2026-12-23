import { Suscripcion } from "./suscripcion";
import { TipoPlan } from "./tipoPlan";

export interface Empresa {
  id: number;
  nombre?: string;
  telefonoContacto?:string
  tipoPlanId?: number;
  tipoPlanIds?: number[];
  tipoPlanes?: TipoPlan[];
  suscripcion?: Suscripcion;
  Plan?: TipoPlan;
  Planes?: TipoPlan[];
}