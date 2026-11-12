'use client';
import { useEffect, useState } from 'react';
import { Alert, CircularProgress, ListItemButton, ListItemIcon, ListItemText, Snackbar } from '@mui/material';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import NotificationsOffIcon from '@mui/icons-material/NotificationsOff';
import usePushNotifications from '../hooks/usePushNotifications';

type Mensaje = { tipo: 'success' | 'error' | 'info'; texto: string };

export default function BotonNotificaciones() {
  const { activo, soportado, loading, verificarEstado, suscribir, desuscribir } =
    usePushNotifications();
  const [mensaje, setMensaje] = useState<Mensaje | null>(null);

  useEffect(() => {
    verificarEstado();
  }, [verificarEstado]);

  async function alternar() {
    if (activo) {
      const ok = await desuscribir();
      if (ok) setMensaje({ tipo: 'info', texto: 'Notificaciones desactivadas' });
    } else {
      const ok = await suscribir();
      setMensaje(
        ok
          ? { tipo: 'success', texto: 'Notificaciones activadas' }
          : { tipo: 'error', texto: usePushNotifications.getState().error ?? 'Error' }
      );
    }
  }

  if (!soportado) return null;

  return (
    <>
      <ListItemButton
        onClick={alternar}
        disabled={loading}
      >
        <ListItemIcon>
          {loading ? <CircularProgress size={24} /> :
            activo ? <NotificationsOffIcon /> : <NotificationsActiveIcon />}
        </ListItemIcon>
        <ListItemText primary={activo ? 'Desactivar notificaciones' : 'Activar notificaciones'} />
      </ListItemButton>

      <Snackbar open={Boolean(mensaje)} autoHideDuration={4000} onClose={() => setMensaje(null)}>
        {mensaje ? (
          <Alert severity={mensaje.tipo} onClose={() => setMensaje(null)} variant="filled">
            {mensaje.texto}
          </Alert>
        ) : undefined}
      </Snackbar>
    </>
  );
}