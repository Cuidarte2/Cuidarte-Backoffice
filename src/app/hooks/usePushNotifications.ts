"use client";
import { create } from "zustand";
import { getTokenFromStorage } from "../utils/auth";

interface StorePushState {
  loading: boolean;
  error: string | null;
  activo: boolean;
  soportado: boolean;
  verificarEstado: () => Promise<void>;
  suscribir: () => Promise<boolean>;
  desuscribir: () => Promise<boolean>;
}

function urlBase64ToUint8Array(base64: string): Uint8Array {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const b64 = (base64 + padding).replace(/-/g, "+").replace(/_/g, "/");
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

const usePushNotifications = create<StorePushState>((set) => ({
  loading: false,
  error: null,
  activo: false,
  soportado: true,

  verificarEstado: async () => {
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      set({ soportado: false });
      return;
    }
    const reg = await navigator.serviceWorker.getRegistration("/sw.js");
    const sub = await reg?.pushManager.getSubscription();
    set({ activo: Boolean(sub) && Notification.permission === "granted" });
  },

  suscribir: async () => {
    set({ loading: true, error: null });
    try {
      const token = getTokenFromStorage();
      if (!token) throw new Error("Usuario no autenticado");

      const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
      if (!publicKey) throw new Error("Falta NEXT_PUBLIC_VAPID_PUBLIC_KEY");

      if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
        throw new Error("Este navegador no soporta notificaciones push");
      }

      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        throw new Error("Permiso de notificaciones denegado");
      }

      const reg = await navigator.serviceWorker.register("/sw.js");
      await navigator.serviceWorker.ready;

      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey) as BufferSource,
      });

      const json = sub.toJSON();
      if (!json.endpoint || !json.keys) throw new Error("Suscripción inválida");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_CUIDARTE_API_URL}/Push/Subscribe`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.NEXT_PUBLIC_CUIDARTE_API_KEY || "",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            endpoint: json.endpoint,
            p256dh: json.keys.p256dh,
            auth: json.keys.auth,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("No se pudo registrar la suscripción");
      }

      set({ activo: true, loading: false });
      return true;
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Error desconocido",
        loading: false,
      });
      return false;
    }
  },

desuscribir: async () => {
  set({ loading: true, error: null });
  try {
    const reg = await navigator.serviceWorker.getRegistration("/sw.js");
    const sub = await reg?.pushManager.getSubscription();

    if (sub) {
      const endpoint = sub.endpoint;

      const token = getTokenFromStorage();
      if (token) {
        try {
          await fetch(
           `${process.env.NEXT_PUBLIC_CUIDARTE_API_URL}/Push/Unsubscribe`,
            {
              method: "DELETE",
              headers: {
                "Content-Type": "application/json",
                "x-api-key": process.env.NEXT_PUBLIC_CUIDARTE_API_KEY || "",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({ endpoint }),
            }
          );
        } catch {
          // la API limpiará la fila luego con el 410/404
        }
      }

      // 2. Quitar la suscripción del navegador
      await sub.unsubscribe();
    }

    set({ activo: false, loading: false });
    return true;
  } catch (err) {
    set({
      error: err instanceof Error ? err.message : "Error desconocido",
      loading: false,
    });
    return false;
  }
},
}));

export default usePushNotifications; 