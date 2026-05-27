const API = 'https://localhost:3001';

function getCSRFToken(){

  const cookies = document.cookie.split(';');

  for(const c of cookies){

    const cookie = c.trim();

    if(cookie.startsWith('csrf_token=')){

      return cookie.substring(
        'csrf_token='.length
      );
    }
  }

  return null;
}

function getHeaders() {
  return {
    'Content-Type': 'application/json',
    'X-CSRF-Token': getCSRFToken()
  };
}

/* =======================
   CSRF
======================= */

export const initCSRF = async ()=>{

  const res = await fetch(
    `${API}/csrf-token`,
    {
      credentials:'include'
    }
  );

  const data = await res.json();

  localStorage.setItem(
    'csrf',
    data.csrfToken
  );
};

/* =======================
   AUTH
======================= */
export const register = async (data) => {
  const res = await fetch(`${API}/auth/register`, {
    method: 'POST',
    credentials:'include',
    headers:getHeaders(),
    body: JSON.stringify(data)
  });
  const json = await res.json();
  console.log(json);
  return json;
};

export const login = async (data) => {
  const res = await fetch(
    `${API}/auth/login`, {

      method: 'POST',
      credentials:'include',
      headers: { 'Content-Type': 'application/json'},
      body: JSON.stringify(data)
    }
  );
  return res.json();
};

export const buscarTareasPorTags =
async (tags)=>{

  const res = await fetch(

    `${API}/tareas/buscar-tags`,

    {
      method:'POST',
      credentials:'include',
      headers:getHeaders(),

      body:JSON.stringify({tags})
    }
  );

  return res.json();
};

export const buscarAdminTareasPorTags =
async (tags)=>{

  const res = await fetch(

    `${API}/tareas/admin/buscar-tags`,

    {
      method:'POST',
      credentials:'include',
      headers:getHeaders(),

      body:JSON.stringify({tags})
    }
  );

  return res.json();
};

export const buscarUsuariosPorTags =
async (tags)=>{

  const res = await fetch(

    `${API}/usuarios/buscar-tags`,

    {
      method:'POST',
      credentials:'include',
      headers:getHeaders(),

      body:JSON.stringify({tags})
    }
  );

  return res.json();
};

/* =======================
   PERSONAS
======================= */
export const getPersonas = async () => {
  const res = await fetch(`${API}/personas`, {
    credentials:'include',
    headers: getHeaders() });
  return res.json();
};

export const getPersonaById = async (id) => {
  const res = await fetch(`${API}/personas/${id}`, {
    credentials:'include',
    headers: getHeaders() });
  return res.json();
};

export const createPersona = async (data) => {
  await fetch(`${API}/personas`, {
    method: 'POST',
    credentials:'include',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
};

export const updatePersona = async (id, data) => {
  await fetch(`${API}/personas/${id}`, {
    method: 'PUT',
    credentials:'include',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
};

export const deletePersona = async (id) => {
  await fetch(`${API}/personas/${id}`, {
    method: 'DELETE',
    credentials:'include',
    headers: getHeaders()
  });
};

export const addTareaToPersona = async (personaId, tareaId) => {
  await fetch(`${API}/personas/${personaId}/tareas/${tareaId}`, {
    method: 'POST',
    credentials:'include',
    headers: getHeaders()
  });
};

export const getPersonaTareas = async (id) => {
  const res = await fetch(`${API}/personas/${id}/tareas`, {
    credentials:'include',
    headers: getHeaders()
  });
  return res.json();
};

export const getPersonaTags = async (id) => {
  const res = await fetch(`${API}/personas/${id}/tags`, {
    credentials:'include',
    headers: getHeaders()
  });
  return res.json();
};

export const removeTareaFromPersona = async (personaId, tareaId) => {
  await fetch(`${API}/personas/${personaId}/tareas/${tareaId}`, {
    method: 'DELETE',
    credentials:'include',
    headers: getHeaders()
  });
};

/* =======================
   TAREAS
======================= */
export const getTareas = async () => {
  const res = await fetch(`${API}/tareas`, {
    headers: getHeaders(),
    credentials:'include'
  });
  return res.json();
};

export const getTareaById = async (id) => {
  const res = await fetch(`${API}/tareas/${id}`, {
    headers: getHeaders(),
    credentials:'include'
  });

  return res.json();
};

export const createTarea = async (data) => {
  const res = await fetch(`${API}/tareas`, {
    method: 'POST',
    credentials:'include',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
  const json = await res.json();
  console.log(json);
  return json;
};

export const updateTarea = async (id, data) => {
  await fetch(`${API}/tareas/${id}`, {
    method: 'PUT',
    credentials:'include',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
};

export const deleteTarea = async (id) => {
  await fetch(`${API}/tareas/${id}`, {
    method: 'DELETE',
    credentials:'include',
    headers: getHeaders()
  });
};

export const addTagToTarea = async (tareaId, tagId) => {
  await fetch(`${API}/tareas/${tareaId}/tags/${tagId}`, {
    method: 'POST',
    credentials:'include',
    headers: getHeaders()
  });
};

export const getTareaTags = async (id) => {
  const res = await fetch(`${API}/tareas/${id}/tags`, {
    credentials:'include',
    headers: getHeaders() });
  return res.json();
};

export const buscarTarea = async (texto) => {
  const res = await fetch(`${API}/tareas/buscar/${texto}`, {
    credentials:'include',
    headers: getHeaders() });
  return res.json();
};

export const getTareaPersona = async (id) => {

  const res = await fetch(
    `${API}/tareas/${id}/persona`,
    {
      credentials:'include',
      headers: getHeaders()
    }
  );

  return res.json();

};

export const removeTagFromTarea = async (tareaId, tagId) => {
  await fetch(`${API}/tareas/${tareaId}/tags/${tagId}`, {
    method: 'DELETE',
    credentials:'include',
    headers: getHeaders()
  });
};

/* =======================
   TAGS
======================= */
export async function getTags() {
  const res = await fetch('https://localhost:3001/tags', {
    credentials:'include',
    headers: getHeaders()
  });
  return res.json();
}

export const getTagById = async (id) => {
  const res = await fetch(`${API}/tags/${id}`, {
    credentials:'include',
    headers: getHeaders()
  });

  return res.json();
};

export async function createTag(data) {
  await fetch('https://localhost:3001/tags', {
    method: 'POST',
    credentials:'include',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
}

export async function updateTag(id, data) {
  await fetch(`https://localhost:3001/tags/${id}`, {
    method: 'PUT',
    credentials:'include',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
}

export async function deleteTag(id) {
  await fetch(`https://localhost:3001/tags/${id}`, {
    method: 'DELETE',
    credentials:'include',
    headers: getHeaders()
  });
}

export const getTagPersonas = async (id) => {
  const res = await fetch(`${API}/tags/${id}/personas`, {
    credentials:'include',
    headers: getHeaders()
  });

  return res.json();
};

export const getTagTareas = async (id) => {
  const res = await fetch(`${API}/tags/${id}/tareas`, {
    credentials:'include',
    headers: getHeaders()
  });

  return res.json();
};

export const getTagsPorUsuario =
async (usuarioId)=>{

  const res = await fetch(

    `${API}/tags/usuario/${usuarioId}`,

    {
      headers:getHeaders(),
      credentials:'include'
    }
  );

  return res.json();
};

export const getTodosTags = async ()=>{

  const res = await fetch(
    `${API}/tags/todos`,
    {
      credentials:'include',
      headers:getHeaders()

    }
  );

  return res.json();
};

/* =======================
   USUARIOS
======================= */
export const getUsuarios = async () => {
  const res = await fetch(`${API}/usuarios`, {
    credentials:'include',
    headers: getHeaders() });
  return res.json();
};

export const getUsuarioById = async (id) => {
  const res = await fetch(`${API}/usuarios/${id}`, {
    credentials:'include',
    headers: getHeaders()
  });

  return res.json();
};

export const updateUsuario = async (id, data) => {
  await fetch(`${API}/usuarios/${id}`, {
    method: 'PUT',
    credentials:'include',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });
};

export const deleteUsuario = async (id) => {
  await fetch(`${API}/usuarios/${id}`, {
    method: 'DELETE',
    credentials:'include',
    headers: getHeaders()
  });
};

export const activarUsuario = async (id) => {
  await fetch(`${API}/usuarios/${id}/activar`, {
    method: 'PATCH',
    credentials:'include',
    headers: getHeaders()
  });
};

export const desactivarUsuario = async (id) => {
  await fetch(`${API}/usuarios/${id}/desactivar`, {
    method: 'PATCH',
    credentials:'include',
    headers: getHeaders()
  });
};