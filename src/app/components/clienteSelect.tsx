import { Autocomplete, TextField, FormControl } from '@mui/material';
import { useState, useEffect } from 'react';
import { Cliente } from '../types/cliente';
import useClientes from '../hooks/useClientes';
import { useDebounce } from '../hooks/useDebounce';

interface Props {
    value: number | null;
    onChange: (cliente: Cliente | null) => void;
    disabled?: boolean;
    label?: string;
}

export default function ClienteSelect({ value, label, onChange, disabled }: Props) {
    const [clienteSeleccionado, setClienteSeleccionado] = useState<Cliente | null>(null);
    const [inputValue, setInputValue] = useState('');
    const [clientesOptions, setClientesOptions] = useState<Cliente[]>([]);

    const { getClienteByTexto, getClienteById, setClienteHook } = useClientes();
    const debouncedInput = useDebounce(inputValue, 500);
    useEffect(() => {
        if (value == null || value === 0) {
            setClienteSeleccionado(null);
            setInputValue('');
            setClientesOptions([]);
            return;
        }

        let active = true;
        (async () => {
            const cliente = await getClienteById(value);
            if (!active || !cliente || Array.isArray(cliente)) return;

            setClienteSeleccionado(cliente);
            setInputValue(`${cliente.nombre} ${cliente.apellido}`);
        })();
        return () => { active = false; };
    }, [value, getClienteById]);

    useEffect(() => {
        if (!debouncedInput || debouncedInput.length < 3) {
            setClientesOptions([]);
            return;
        }
        let active = true;
        (async () => {
            const resultados = await getClienteByTexto(debouncedInput);
            if (active) setClientesOptions(resultados);
        })();
        return () => { active = false };
    }, [debouncedInput, getClienteByTexto]);


    return (
        <FormControl fullWidth>
            <Autocomplete<Cliente, false, false, false>
                disabled={disabled}
                options={clientesOptions}
                getOptionLabel={(c) => `${c.nombre} ${c.apellido} - ${c.ci}`}
                isOptionEqualToValue={(opt, val) => opt.id === val?.id}
                value={clienteSeleccionado}
                onChange={(_, nuevoCliente) => {
                    setClienteSeleccionado(nuevoCliente);
                    onChange(nuevoCliente);
                      setClienteHook(nuevoCliente);
                }}
                onInputChange={(_, newText, reason) => {
                    if (reason === 'clear') {
                        setClienteSeleccionado(null);
                        onChange(null);
                        setClientesOptions([]);
                        setInputValue('');
                        return;
                    }
                    setInputValue(newText);
                }}
                renderInput={(params) => (
                    <TextField {...params} label={label ?? "Cliente"}  variant="standard" />
                )}
            />
        </FormControl>
    );
}