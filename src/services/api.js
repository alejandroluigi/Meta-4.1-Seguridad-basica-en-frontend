const API = 'https://localhost:3001';

function getHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token')}`
  };
}

/* =======================
   AUTH
======================= */
export const register = async (data) => {
  const res = await fetch(`${API}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const login = async (data) => {
  const res = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
};

/* =======================
   PERSONAS
======================= */
export const getPersonas = async () => {
  const res = await fetch(`${API}/personas`, { headers: getHeaders() });
  return res.json();
};

export const getPersonaById = async (id) => {
  const res = await fetch(`${API}/personas/${id}`, { headers: getHeaders() });
  return res.json();
};

export const createPersona = async (data) => {
  await fetch(`${API}/personas`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
};

export const updatePersona = async (id, data) => {
  await fetch(`${API}/personas/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
};

export const deletePersona = async (id) => {
  await fetch(`${API}/personas/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
};

export const addTareaToPersona = async (personaId, tareaId) => {
  await fetch(`${API}/personas/${personaId}/tareas/${tareaId}`, {
    method: 'POST',
    headers: getHeaders()
  });
};

export const getPersonaTareas = async (id) => {
  const res = await fetch(`${API}/personas/${id}/tareas`, { headers: getHeaders() });
  return res.json();
};

export const getPersonaTags = async (id) => {
  const res = await fetch(`${API}/personas/${id}/tags`, { headers: getHeaders() });
  return res.json();
};

export const removeTareaFromPersona = async (personaId, tareaId) => {
  await fetch(`${API}/personas/${personaId}/tareas/${tareaId}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
};

/* =======================
   TAREAS
======================= */
export const getTareas = async () => {
  const res = await fetch(`${API}/tareas`, { headers: getHeaders() });
  return res.json();
};

export const getTareaById = async (id) => {
  const res = await fetch(`${API}/tareas/${id}`, {
    headers: getHeaders()
  });

  return res.json();
};

export const createTarea = async (data) => {
  await fetch(`${API}/tareas`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
};

export const updateTarea = async (id, data) => {
  await fetch(`${API}/tareas/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
};

export const deleteTarea = async (id) => {
  await fetch(`${API}/tareas/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
};

export const addTagToTarea = async (tareaId, tagId) => {
  await fetch(`${API}/tareas/${tareaId}/tags/${tagId}`, {
    method: 'POST',
    headers: getHeaders()
  });
};

export const getTareaTags = async (id) => {
  const res = await fetch(`${API}/tareas/${id}/tags`, { headers: getHeaders() });
  return res.json();
};

export const buscarTarea = async (texto) => {
  const res = await fetch(`${API}/tareas/buscar/${texto}`, { headers: getHeaders() });
  return res.json();
};

export const getTareaPersona = async (id) => {

  const res = await fetch(
    `${API}/tareas/${id}/persona`,
    {
      headers: getHeaders()
    }
  );

  return res.json();

};

export const removeTagFromTarea = async (tareaId, tagId) => {
  await fetch(`${API}/tareas/${tareaId}/tags/${tagId}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
};

/* =======================
   TAGS
======================= */
export async function getTags() {
  const res = await fetch('https://localhost:3001/tags', {
    headers: getHeaders()
  });
  return res.json();
}

export const getTagById = async (id) => {
  const res = await fetch(`${API}/tags/${id}`, {
    headers: getHeaders()
  });

  return res.json();
};

export async function createTag(data) {
  await fetch('https://localhost:3001/tags', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
}

export async function updateTag(id, data) {
  await fetch(`https://localhost:3001/tags/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
}

export async function deleteTag(id) {
  await fetch(`https://localhost:3001/tags/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
}

export const getTagPersonas = async (id) => {
  const res = await fetch(`${API}/tags/${id}/personas`, {
    headers: getHeaders()
  });

  return res.json();
};

export const getTagTareas = async (id) => {
  const res = await fetch(`${API}/tags/${id}/tareas`, {
    headers: getHeaders()
  });

  return res.json();
};

/* =======================
   USUARIOS
======================= */
export const getUsuarios = async () => {
  const res = await fetch(`${API}/usuarios`, { headers: getHeaders() });
  return res.json();
};

export const getUsuarioById = async (id) => {
  const res = await fetch(`${API}/usuarios/${id}`, {
    headers: getHeaders()
  });

  return res.json();
};

export const updateUsuario = async (id, data) => {
  await fetch(`${API}/usuarios/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
};

export const deleteUsuario = async (id) => {
  await fetch(`${API}/usuarios/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
};

export const activarUsuario = async (id) => {
  await fetch(`${API}/usuarios/${id}/activar`, {
    method: 'PATCH',
    headers: getHeaders()
  });
};

export const desactivarUsuario = async (id) => {
  await fetch(`${API}/usuarios/${id}/desactivar`, {
    method: 'PATCH',
    headers: getHeaders()
  });
};