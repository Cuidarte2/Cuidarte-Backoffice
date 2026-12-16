import { useEffect } from "react";
import useTipoPlan from "../hooks/useTipoPlan";
import { TipoPlan } from "../types/tipoPlan";
import {
  Checkbox,
  FormControl,
  InputLabel,
  ListItemText,
  MenuItem,
  Select,
} from "@mui/material";

interface BaseProps {
  disabled?: boolean;
}

interface SingleProps extends BaseProps {
  multiple?: false;
  value: number;
  onChange: (plan: TipoPlan) => void;
}

interface MultipleProps extends BaseProps {
  multiple: true;
  value: number[];
  onChange: (plans: TipoPlan[]) => void;
}

type Props = SingleProps | MultipleProps;

export default function TipoPlanSelect(props: Props) {
  const { disabled } = props;
  const { tiposPlanes, fetchTipoPlan } = useTipoPlan();
  useEffect(() => {
    if (!tiposPlanes.length) {
      fetchTipoPlan();
    }
  }, [tiposPlanes.length, fetchTipoPlan]);

  const selectedPlanIds = props.multiple
    ? props.value.filter((id) => tiposPlanes.some((tipo) => tipo.id === id))
    : [];
  const selectedIds = props.multiple
    ? selectedPlanIds
    : tiposPlanes.some((tipo) => tipo.id === props.value)
      ? props.value
      : "";

  return (
    <FormControl fullWidth>
      <InputLabel>{props.multiple ? "Tipos de plan" : "Tipo de plan"}</InputLabel>
      <Select
        multiple={props.multiple}
        value={selectedIds}
        label={props.multiple ? "Tipos de plan" : "Tipo de plan"}
        onChange={(e) => {
          if (props.multiple) {
            const selectedValue = e.target.value as string | number[];
            const ids = typeof selectedValue === "string"
              ? selectedValue.split(",").map(Number)
              : selectedValue.map(Number);
            const plans = ids
              .map((id) => tiposPlanes.find((tipo) => tipo.id === id))
              .filter((plan): plan is TipoPlan => Boolean(plan));
            props.onChange(plans);
            return;
          }

          const plan = tiposPlanes.find((tipo) => tipo.id === Number(e.target.value));
          if (plan) props.onChange(plan);
        }}
        disabled={disabled || !tiposPlanes.length}
        renderValue={props.multiple
          ? (selected) => (selected as number[])
              .map((id) => tiposPlanes.find((tipo) => tipo.id === id)?.nombre)
              .filter(Boolean)
              .join(", ")
          : undefined}
      >
        {!tiposPlanes.length ? (
          <MenuItem disabled>Cargando planes...</MenuItem>
        ) : (
          tiposPlanes.map((tipo) => (
            <MenuItem key={tipo.id} value={tipo.id}>
              {props.multiple && (
                <Checkbox
                  checked={tipo.id !== undefined && selectedPlanIds.includes(tipo.id)}
                />
              )}
              {props.multiple ? <ListItemText primary={tipo.nombre} /> : tipo.nombre}
            </MenuItem>
          ))
        )}
      </Select>
    </FormControl>
  );
}
