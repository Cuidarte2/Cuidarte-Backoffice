'use client';
import { useEffect, useState } from 'react';
import { Paper, Typography, Button, TextField, Stack } from '@mui/material';
import ConfirmButton from '@/app/components/confirmButton';
import TipoPlanSelect from '@/app/components/tipoPlanSelect';
import useTipoPlan from '@/app/hooks/useTipoPlan';
import { Empresa } from '@/app/types/empresa';
import useEmpresas from '@/app/hooks/useEmpresas';
import useMensualidad from '@/app/hooks/useMensualidad';
import { DataGrid, GridColDef, GridValueGetter } from '@mui/x-data-grid';
import { Mensualidad, MensualidadEstado } from '@/app/types/suscripcion';


interface Props {
  empresa: Empresa;
  onVolver: () => void;

}


export default function EmpresaDetalle({ empresa, onVolver }: Props) {
  const [editando, setEditando] = useState(false);
  const [formData, setFormData] = useState<Empresa>(() => ({
    ...empresa,
    tipoPlanIds: empresa.tipoPlanIds?.length
      ? empresa.tipoPlanIds
      : empresa.tipoPlanes?.length
        ? empresa.tipoPlanes
            .map((plan) => plan.id)
            .filter((id): id is number => id !== undefined)
        : empresa.tipoPlanId
          ? [empresa.tipoPlanId]
          : [],
  }));
  const { update, remove, addPlan, removePlan } = useEmpresas();
  const { pagarMensualidadEmpresa } = useMensualidad();
  const { tiposPlanes, fetchTipoPlan } = useTipoPlan();
  const { fetchMensualidad } = useMensualidad();
  const [mensualidades, setMensualidades] = useState<Mensualidad[] | null>(null);
  const handleChange = (field: keyof typeof formData) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [field]: event.target.value });
  };

  useEffect(() => {
    if (tiposPlanes.length === 0) {
      fetchTipoPlan();
    }
  }, [tiposPlanes.length,fetchTipoPlan]);

    const onPagarMensualidad = (id: number) => {
     pagarMensualidadEmpresa(id);
  };

 useEffect(() => {
    const fetchData = async () => {
      if (empresa.suscripcion?.id) {
        const result = await fetchMensualidad(empresa.suscripcion.id as number,-1);
        if (result != undefined) setMensualidades(result);
      }
    };
    fetchData();
  }, [empresa.suscripcion?.id, fetchMensualidad]);

  const handleGuardar = async () => {
    try {
      const planesActuales = formData.tipoPlanIds ?? [];
      const planesOriginales = empresa.tipoPlanIds?.length
        ? empresa.tipoPlanIds
        : empresa.tipoPlanes?.length
          ? empresa.tipoPlanes
              .map((plan) => plan.id)
              .filter((id): id is number => id !== undefined)
          : empresa.tipoPlanId
            ? [empresa.tipoPlanId]
            : [];
      const planesAgregar = planesActuales.filter(
        (planId) => !planesOriginales.includes(planId)
      );
      const planesQuitar = planesOriginales.filter(
        (planId) => !planesActuales.includes(planId)
      );

      await update({
        id: empresa.id,
        nombre: formData.nombre,
        telefonoContacto: formData.telefonoContacto,
        tipoPlanes: tiposPlanes.filter((plan) =>
          planesOriginales.includes(plan.id ?? -1)
        ),
      });
      await Promise.all([
        ...planesAgregar.map((planId) => {
          const plan = tiposPlanes.find((tipoPlan) => tipoPlan.id === planId);
          return plan ? addPlan(empresa.id, plan) : Promise.resolve();
        }),
        ...planesQuitar.map((planId) => removePlan(empresa.id, planId)),
      ]);
      setEditando(false);
    } catch {
      return;
    }
  };
 console.log(formData);

  const onEliminar = async (id: number) => {
    try {
      await remove(id);
      onVolver();
    } catch {
      return;
    }
  }
  const columns: GridColDef<Mensualidad>[] = [
      {
        field: 'periodoDesde',
        headerName: 'Periodo desde',
        width: 150,
        valueGetter: (params: Parameters<GridValueGetter>[0]) =>
          params ? new Date(params as string | number | Date).toLocaleDateString() : ''
      },
      {
        field: 'periodoHasta',
        headerName: 'Periodo hasta',
        width: 150,
        valueGetter: (params: Parameters<GridValueGetter>[0]) =>
          params ? new Date(params as string | number | Date).toLocaleDateString() : ''
      },
         {
      field: 'precio',
      headerName: 'Monto',
      width: 150,
      renderCell: () => {
        const planIds = empresa.tipoPlanIds?.length
          ? empresa.tipoPlanIds
          : empresa.tipoPlanId
            ? [empresa.tipoPlanId]
            : [];
        const precio = planIds.reduce((total, id) => {
          const plan = tiposPlanes.find((tipo) => tipo.id === id);
          return total + (plan?.precio ?? 0);
        }, 0);
        return <span>{planIds.length ? precio : '—'}</span>;
      }
    },
      {
        field: 'estado',
        headerName: 'Estado',
        width: 120,
        valueGetter: (params: Parameters<GridValueGetter>[0]) =>
          MensualidadEstado[params] ?? 'Desconocido'
      },
    ];
  return (
    <Paper sx={{ width: '100%', height: '100vh', p: 4 }} elevation={3}>
      <Stack direction="row" spacing={2} mb={2}>
        <Button variant="contained" color="primary" onClick={onVolver}>
          Volver
        </Button>
      </Stack>

      <Typography variant="h4" gutterBottom>
        Detalle de empresa
      </Typography>

      <Stack spacing={2}>
        <TextField
          label="Nombre"
          value={formData.nombre}
          onChange={handleChange('nombre')}
          fullWidth
          disabled={!editando}
        />
        <TextField
          label="Teléfono"
          type="text"
          value={formData.telefonoContacto ?? ''}
          onChange={handleChange('telefonoContacto')}
          fullWidth
          disabled={!editando}
        />
        {tiposPlanes.length ? (
          <TipoPlanSelect
            multiple
            value={formData.tipoPlanIds ?? []}
            onChange={(planes) => {
              setFormData({
                ...formData,
                Plan: planes[0],
                Planes: planes,
                tipoPlanes: planes,
                tipoPlanId: planes[0]?.id,
                tipoPlanIds: planes
                  .map((plan) => plan.id)
                  .filter((id): id is number => id !== undefined),
              });
            }}
            disabled={!editando}
          />
        ) : (
          <Typography variant="body2" color="textSecondary">
            Cargando plan del cliente...
          </Typography>
        )}


        <TextField
          label="ID"
          value={formData.id}
          fullWidth
          disabled
        />
         {mensualidades && mensualidades.length > 0 && (
                  <DataGrid
                    rows={mensualidades}
                    columns={columns}
                    getRowId={row => row.id}
                    hideFooter
                    autoHeight
                    sx={{ border: 0 }}
                  />
                )}
      </Stack>
      <Stack direction="row" spacing={2} mt={4}>
        {!editando && (
          <Button
            variant="contained"
            color="warning"
            onClick={() => setEditando(true)}
          >
            Editar
          </Button>
        )}

        <ConfirmButton

          onConfirm={() => onEliminar(empresa.id as number)}
          confirmText="¿Eliminar esta empresa?"
          buttonProps={{ variant: "outlined", color: "error", disabled: editando }}
        >
          Eliminar
        </ConfirmButton>
          <ConfirmButton
                  onConfirm={() => onPagarMensualidad(empresa.suscripcion?.id as number)}
                  confirmText="¿Pagar mensualidad?"
                  buttonProps={{ variant: "outlined", disabled: editando }}
                >
                  Pagar mensualidad
                </ConfirmButton>

        {editando && (
          <>
            <ConfirmButton
              onConfirm={() => handleGuardar()}
              confirmText="¿Aplicar los cambios realizados?"
              buttonProps={{ variant: "contained", color: "success" }}
            >
              Guardar cambios
            </ConfirmButton>


            <Button
              variant="outlined"
              onClick={() => {
                setFormData({ ...empresa });
                setEditando(false);
              }}
            >
              Cancelar
            </Button>
          </>
        )}
      </Stack>

    </Paper>
  );
}