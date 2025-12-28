import { memo } from 'react';
import { FaTrash, FaEdit } from 'react-icons/fa';
import Table from 'react-bootstrap/Table';

export const GenericTable = memo( ({ items, campos, handleEdit, handleDelete }) => (
    <div className="table-scroll">
        <Table  className="table-bordered  align-middle text-center table-sm">
            <thead className="table-secondary">
                <tr>
                    {campos.map(c => 
                    <th key={c.atributo}>{c.label}</th>
                    )}
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {items.map(item => (
                <tr key={item.id}>
                    {campos.map(c => 
                    <td key={c.atributo}>{item[c.atributo + "_nombre"] ?? item[c.atributo]}</td>
                    )}
                    <td>
                        <button className="btn btn-primary btn-sm me-1" onClick={() => handleEdit(item)}><FaEdit /></button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item)}><FaTrash /></button>
                    </td>
                </tr>
            ))}
            </tbody>
        </Table>
    </div>
    )
);
