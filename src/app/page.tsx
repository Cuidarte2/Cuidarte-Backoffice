'use client';
import { useEffect, useState, useCallback } from "react";
import { Accordion, AccordionDetails, AccordionSummary, Alert, Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Paper, Snackbar, Typography, useMediaQuery } from "@mui/material";
import AssignmentIcon from "@mui/icons-material/Assignment";
//icons
import GroupIcon from '@mui/icons-material/Group';
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import ApartmentIcon from '@mui/icons-material/Apartment';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import PhotoSizeSelectActualIcon from '@mui/icons-material/PhotoSizeSelectActual';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FileOpenIcon from '@mui/icons-material/FileOpen';
import { useTheme } from "@mui/material/styles";
import TipoServicioPage from "./tipoServicio/TipoServicioPage";
import TareasPage from "./tareas/TareasPage";
import ClientesPage from "./clientes/ClientesPage";
import TipoPlanPage from "./tipoPlan/TipoPlanPage";
import EquiposPage from "./equipo/EquipoPage";
import EmpresasPage from "./empresa/EmpresaPage";
import ImportarExcelPage from "./importarExcel/ImportarExcelPage";
import { useRouter } from "next/navigation";
import { getTokenFromStorage } from "@/app/utils/auth";
import useUsersStore from "@/app/hooks/useUsersStore";
import FondoPortadaPage from "./fondoPortada/FondoPortadaPage";
import BotonNotificaciones from "./components/botonNotificaciones";
import useEmpresas from "./hooks/useEmpresas";
export default function BackofficePage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const router = useRouter();
  const [selectedMenu, setSelectedMenu] = useState("Tareas");
  const [loading, setLoading] = useState(true);
  const { logout } = useUsersStore();
  const { error: empresasError, clearError: clearEmpresasError } = useEmpresas();
  useEffect(() => {
      const token = getTokenFromStorage();
    if (!token) {
      router.replace("/login");
    } else {
      setLoading(false);
    }
  }, [router]);

  const handleLogout = useCallback(() => {
    logout();
    router.replace("/login");
  }, [logout, router]);

useEffect(() => {
  if (selectedMenu === 'Logout') {
    handleLogout()
  }
}, [selectedMenu, handleLogout]);


  if (loading) return null;
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        height: '100vh',
      }}
    >
      <Box
        sx={{
          width: isMobile ? '100%' : 250,
          height: isMobile ? 'auto' : '100vh',
          bgcolor: theme.palette.background.default,
        }}
      >
        {isMobile ? (
  <Accordion>
    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
      <Typography>Menú</Typography>
    </AccordionSummary>
    <AccordionDetails>
      <List>
        {[
          "Tareas",
          "Clientes",
          "Equipo",
          "TipoPlan",
          "TipoServicio",
          "Empresa",
          "Fondo Portada",
          "Importar Excel",
          "Activar notificaciones",
          "Logout",
        ].map((item) => (
          item === "Activar notificaciones" ? (
            <ListItem key={item} disablePadding>
              <BotonNotificaciones />
            </ListItem>
          ) : (
            <ListItem key={item} disablePadding>
              <ListItemButton onClick={() => setSelectedMenu(item)}>
                <ListItemIcon>
                  {item === "Tareas" ? (
                    <AssignmentIcon />
                  ) : item === "Clientes" ? (
                    <PersonIcon />
                  ) : item === "TipoServicio" ? (
                    <SupportAgentIcon />
                  ) : item === "Equipo" ? (
                    <GroupIcon />
                  ) : item === "TipoPlan" ? (
                    <DashboardIcon />
                  ) : item === "Empresa" ? (
                    <ApartmentIcon />
                  ) : item === "Fondo Portada" ? (
                    <PhotoSizeSelectActualIcon />
                  ) : item === "Importar Excel" ? (
                    <FileOpenIcon />
                  ) : (
                    <LogoutIcon />
                  )}
                </ListItemIcon>
                <ListItemText primary={item} />
              </ListItemButton>
            </ListItem>
          )
        ))}
      </List>
    </AccordionDetails>
  </Accordion>
) : (
  <Paper
    elevation={0}
    sx={{
      width: 250,
      height: "100vh",
      bgcolor: '#b2cbdd',
    }}
  >
    <List>
            {['Tareas', 'Clientes', 'Equipo', 'TipoPlan', 'TipoServicio','Empresa', 'Fondo Portada', 'Importar Excel','Activar notificaciones', 'Logout'].map((item) => (
              item === 'Activar notificaciones' ? (
                <ListItem key={item} disablePadding>
                  <BotonNotificaciones />
                </ListItem>
              ) : (
                <ListItem key={item} disablePadding>
                  <ListItemButton
                    onClick={() => setSelectedMenu(item)}
                    selected={selectedMenu === item}
                    sx={{
                      minHeight: 48,
                      '&.Mui-selected': {
                        bgcolor: '#dbe9f3',
                      },
                      '&.Mui-selected:hover': {
                        bgcolor: '#dbe9f3',
                      },
                    }}
                  >
                    <ListItemIcon>
                      {item === 'Tareas' ? (
                        <AssignmentIcon />
                      ) : item === 'Clientes' ? (
                        <PersonIcon />
                      ) : item === 'TipoServicio' ? (
                        <SupportAgentIcon />
                      ) : item === 'Equipo' ? (
                        <GroupIcon />
                      ) : item === 'TipoPlan' ? (
                        <DashboardIcon />
                      ) : item === 'Empresa' ? (
                        <ApartmentIcon />
                      ) : item === 'Fondo Portada' ? (
                        <PhotoSizeSelectActualIcon />
                      ) : item === 'Importar Excel' ? (
                        <FileOpenIcon />
                      ) : (
                        <LogoutIcon />
                      )}
                    </ListItemIcon>
                    <ListItemText primary={item} />
                  </ListItemButton>
                </ListItem>
              )
            ))}
    </List>
  </Paper>
)}

      </Box>

      <Box
        sx={{
          flexGrow: 1,
          padding: 3,
        }}
      >
        {selectedMenu === 'Tareas' && <TareasPage />}
        {selectedMenu === 'Clientes' && <ClientesPage />}
        {selectedMenu === 'TipoServicio' && <TipoServicioPage />}
        {selectedMenu === 'TipoPlan' && <TipoPlanPage />}
        {selectedMenu === 'Equipo' && <EquiposPage />}
        {selectedMenu === 'Empresa' && <EmpresasPage />}
        {selectedMenu === 'Fondo Portada' && <FondoPortadaPage />}
        {selectedMenu === 'Importar Excel' && <ImportarExcelPage />}
        {selectedMenu === 'Logout' && (
          <Typography variant="h4">Cerrando sesión...</Typography>
        )}
      </Box>
      <Snackbar
        open={Boolean(empresasError)}
        autoHideDuration={6000}
        onClose={clearEmpresasError}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          severity="error"
          onClose={clearEmpresasError}
          sx={{ width: "100%" }}
        >
          {empresasError}
        </Alert>
      </Snackbar>
    </Box>
  );
};
