"use client";
import { create } from "zustand";
import { clearSession, getTokenFromStorage } from "../utils/auth";
import { Empresa } from "../types/empresa";
import { TipoPlan } from "../types/tipoPlan";

interface StoreEmpresaState {
  empresas: Empresa[];
  loading: boolean;
  error: string | null;
  clearError: () => void;
  fetchEmpresas: () => Promise<void>;
  addEmpresa: (empresa: Empresa) => Promise<void>;
  update: (empresa: Empresa) => Promise<void>;
  remove: (id: number) => Promise<void>;
  addPlan: (empresaId: number, plan: TipoPlan) => Promise<void>;
  removePlan: (empresaId: number, planId: number) => Promise<void>;
}

const useEmpresas = create<StoreEmpresaState>((set) => ({
  empresas: [],
  loading: false,
  error: null,
  clearError: () => set({ error: null }),
  fetchEmpresas: async () => {
    set({ loading: true, error: null });
    try {
      const token = getTokenFromStorage();
      if (!token) throw new Error("Usuario no autenticado");
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_CUIDARTE_API_URL}/Empresa/ObtenerTodos`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.NEXT_PUBLIC_CUIDARTE_API_KEY || "",
            Authorization: `Bearer ${token}`,
          },
          redirect: "follow",
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          clearSession();
          set({ empresas: [], error: "Sesión expirada" });
          throw new Error("Sesión expirada, vuelva a iniciar sesión");
        }
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al obtener empresas");
      }
      const data = await response.json();
      set({ empresas: data, loading: false });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Error desconocido",
        loading: false,
      });
    }
  },

  addEmpresa: async (empresa: Empresa) => {
    set({ error: null });
    try {
      const token = getTokenFromStorage();
      if (!token) throw new Error("Usuario no autenticado");
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_CUIDARTE_API_URL}/Empresa/Crear`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.NEXT_PUBLIC_CUIDARTE_API_KEY || "",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(empresa),
        }
      );
      if (!response.ok) {
        if (response.status === 401) {
          clearSession();
          set({ empresas: [], error: "Sesión expirada" });
          throw new Error("Sesión expirada, vuelva a iniciar sesión");
        }
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al obtener empresas");
      }
      const data = await response.json();
      set((state) => {
        const sinDuplicado = state.empresas.filter((e) => e.id !== data.id);
        return { empresas: [...sinDuplicado, data] };
      });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Error desconocido",
        loading: false,
      });
      throw err;
    }
  },
  update: async (empresa: Empresa) => {
    set({ error: null });
    try {
      const token = getTokenFromStorage();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_CUIDARTE_API_URL}/Empresa/Editar`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.NEXT_PUBLIC_CUIDARTE_API_KEY || "",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(empresa),
          redirect: "follow",
        }
      );
      if (!response.ok) {
        if (response.status === 401) {
          clearSession();
          set({ empresas: [], error: "Sesión expirada" });
          throw new Error("Sesión expirada, vuelva a iniciar sesión");
        }
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al editar la empresa");
      }
      const data = await response.json();
      set((state) => ({
        empresas: state.empresas.map((e) =>
          e.id == data.id ? data : e
        ),
      }));
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Error desconocido",
        loading: false,
      });
      throw err;
    }
  },
  remove: async (id: number) => {
    set({ error: null });
    try {
      const token = getTokenFromStorage();
      if (!token) throw new Error("Usuario no autenticado");
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_CUIDARTE_API_URL}/Empresa/Eliminar`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.NEXT_PUBLIC_CUIDARTE_API_KEY || "",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(id),
          redirect: "follow",
        }
      );
      if (!response.ok) {
        if (response.status === 401) {
          clearSession();
          set({ empresas: [], error: "Sesión expirada" });
          throw new Error("Sesión expirada, vuelva a iniciar sesión");
        }
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al eliminar el empresa");
      }
      set((state) => ({
        empresas: state.empresas.filter((e) => e.id !== id),
      }));
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Error desconocido",
        loading: false,
      });
      throw err;
    }
  },
  addPlan: async (empresaId: number, plan: TipoPlan) => {
    set({ error: null });
    try {
      const token = getTokenFromStorage();
      if (!token) throw new Error("Usuario no autenticado");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_CUIDARTE_API_URL}/Empresa/AgregarPlan?empresaId=${empresaId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.NEXT_PUBLIC_CUIDARTE_API_KEY || "",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(plan),
          redirect: "follow",
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          clearSession();
          set({ empresas: [], error: "Sesión expirada" });
          throw new Error("Sesión expirada, vuelva a iniciar sesión");
        }
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al agregar el plan a la empresa");
      }

      set((state) => ({
        empresas: state.empresas.map((empresa) => {
          if (empresa.id !== empresaId) return empresa;

          const planes = [
            ...(empresa.tipoPlanes ?? []).filter(
              (tipoPlan) => tipoPlan.id !== plan.id
            ),
            plan,
          ];
          const tipoPlanIds = planes
            .map((tipoPlan) => tipoPlan.id)
            .filter((id): id is number => id !== undefined);

          return {
            ...empresa,
            TipoPlanes: planes,
            Planes: planes,
            Plan: planes[0],
            tipoPlanId: planes[0]?.id,
            tipoPlanIds,
          };
        }),
      }));
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Error desconocido",
        loading: false,
      });
      throw err;
    }
  },
  removePlan: async (empresaId: number, planId: number) => {
    set({ error: null });
    try {
      const token = getTokenFromStorage();
      if (!token) throw new Error("Usuario no autenticado");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_CUIDARTE_API_URL}/Empresa/QuitarPlan?empresaId=${empresaId}&planId=${planId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.NEXT_PUBLIC_CUIDARTE_API_KEY || "",
            Authorization: `Bearer ${token}`,
          },
          redirect: "follow",
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          clearSession();
          set({ empresas: [], error: "Sesión expirada" });
          throw new Error("Sesión expirada, vuelva a iniciar sesión");
        }
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al quitar el plan de la empresa");
      }

      set((state) => ({
        empresas: state.empresas.map((empresa) => {
          if (empresa.id !== empresaId) return empresa;

          const planes = (empresa.tipoPlanes ?? []).filter(
            (tipoPlan) => tipoPlan.id !== planId
          );
          const tipoPlanIds = planes
            .map((tipoPlan) => tipoPlan.id)
            .filter((id): id is number => id !== undefined);

          return {
            ...empresa,
            tipoPlanes: planes,
            Planes: planes,
            Plan: planes[0],
            tipoPlanId: planes[0]?.id,
            tipoPlanIds,
          };
        }),
      }));
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Error desconocido",
        loading: false,
      });
      throw err;
    }
  },
}));

export default useEmpresas;
