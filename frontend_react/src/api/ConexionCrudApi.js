const API = '/api'

// async indica que la función devuelve siempre una promesa
async function getAllData(recurso, token) { 
    // await detiene ejecucion y espera promesa
    const resp = await fetch(`${API}${recurso}/`, { 
        headers: {
            'Content-Type':'application/json',
            'Authorization': `Bearer ${token}`,
        },
    }) // await promesa{response} = response
    if(!resp.ok) throw new Error(`Error conexion GET/ ${recurso}`); /* error que se captura con tyr/catch */
    const json = await resp.json();
    return json;
}

async function createData(form, recurso, token) {
    const resp = await fetch(`${API}${recurso}/`, {
            method: 'POST',
            headers: {
                'Content-Type':'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(form),
    });
    if(!resp.ok) {
        if(resp.status === 400) {
            const errorData = await resp.json(); // si el codigo ya existe me da un json con el error
            throw new Error(JSON.stringify(errorData));
        } else if (resp.status >= 500) {
            throw new Error(`Error conexion POST/ ${recurso}`);
        } else {
            // Otros errores (401, 403, etc.)
            throw new Error(`Error inesperado (${resp.status}) POST /${recurso}`);
        }
    }
    const json = await resp.json();
    return json;
}

async function updateData(editing, recurso, token) {
    const resp = await fetch(`${API}${recurso}/${editing.id}/`, {
        method: 'PUT',
        headers: {
            'Content-Type':'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editing)
        });
    if (!resp.ok) {
        if (resp.status === 400) {
            const errorData = await resp.json();
            throw new Error(JSON.stringify(errorData));  
        } else {
            throw new Error(`Error conexion PUT/ ${recurso}`);
        }
    }

    const json = await resp.json();
    return json;
}

async function deleteData(id, recurso, token) {
    const resp = await fetch(`${API}${recurso}/${id}/`, {
        method: 'DELETE',
        headers: {
            'Content-Type':'application/json',
            'Authorization': `Bearer ${token}`
        }, 
    });
    if(!resp.ok) throw new Error(`Error conexion Delete/ ${recurso}`);
    return true;
}

export default {getAllData, createData, updateData, deleteData};