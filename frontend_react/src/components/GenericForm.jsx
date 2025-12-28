import { FaSave } from 'react-icons/fa';

export const GenericForm = ({ form, setForm, handleSubmit, campos, errorMessage, editing = false}) => {
    if (editing) return null;
    
    return (
        <form onSubmit={handleSubmit} className="row g-2 mb-0 form-small">
            {/* CHECKBOX PARA ELEGIR SI EL CÓDIGO ES AUTOMÁTICO */}
            <div className="form-create col-10 d-flex align-items-center mb-1">
                <input
                    type="checkbox"
                    id="codigoAuto"
                    className="form-check-input me-2"
                    checked={!!form.codigoAuto}
                    onChange={(e) =>
                        setForm({ ...form, codigoAuto: e.target.checked, codigo: '' })
                    }
                />
                <label htmlFor="codigoAuto" className="form-check-label">
                    Código automático
                </label>
            </div>
            {campos.map(c => (
            <div className="form-create col-md-3 p-1" key={c.atributo}>
                {/* Si es SELECT */}
                {c.type === 'select' ? (
                    <select
                        className="form-control"
                        value={form[c.atributo] ?? 0}
                        onChange={e => setForm({ ...form, [c.atributo]: Number(e.target.value) })}
                        required
                    >
                        <option value={0} disabled>Seleccione {c.label}</option>
                        {c.opciones?.map(op => (
                            <option key={op.value} value={op.value} >
                                {op.label}
                            </option>
                        ))}
                    </select>
                ) : (
                // Si es INPUT normal
                    <input
                        className="form-control"
                        type={c.type || 'text'}
                        placeholder={
                            c.atributo !== 'codigo'
                                ? c.label
                                : (form.codigoAuto
                                        ? 'Código'
                                        : 'Código manual...')
                        }
                        value={form[c.atributo]}
                        onChange={e => setForm({ ...form, [c.atributo]: e.target.value })}
                        required={c.atributo !== 'codigo' && !form.codigoAuto}
                        disabled={c.atributo === 'codigo' && form.codigoAuto}
                    />
                )}
            </div>
            ))}
            {errorMessage && <div style={{ color: 'red', marginTop: '5px' }}>{errorMessage}</div>}
            <div className="col-12 text-center p-2">
            <button type="submit" className="btn btn-success"><FaSave /> Guardar</button>
            </div>
        </form>
    );
};