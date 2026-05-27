<template>

<v-container>

  <h1 class="mb-6">
    Búsquedas
  </h1>

  <!-- BUSCAR TAREAS -->

  <v-card class="pa-4 mb-6">

    <h2>Buscar tareas por tags</h2>

    <v-combobox
      v-model="tagsTareas"
      multiple
      label="Tags"
    />

    <v-btn
      color="primary"
      class="mt-3"
      @click="buscarTareas"
    >
      Buscar
    </v-btn>

    <v-data-table
      class="mt-4"
      :headers="headersTareas"
      :items="tareas"
    />

  </v-card>

  <!-- ADMIN -->

  <v-card
    class="pa-4 mb-6"
    v-if="usuario?.rol === 'ADMIN'"
  >

    <h2>Buscar usuarios por tags</h2>

    <v-combobox
      v-model="tagsUsuarios"
      multiple
      label="Tags"
    />

    <v-btn
      color="orange"
      class="mt-3"
      @click="buscarUsuarios"
    >
      Buscar usuarios
    </v-btn>

    <v-data-table
      class="mt-4"
      :headers="headersUsuarios"
      :items="usuarios"
    />

  </v-card>

  <!-- TAGS POR USUARIO -->

  <v-card
    class="pa-4"
    v-if="usuario?.rol === 'ADMIN'"
  >

    <h2>Buscar tags por usuario</h2>

    <v-select
      v-model="usuarioSeleccionado"
      :items="listaUsuarios"
      item-title="email"
      item-value="id"
      label="Usuario"
    />

    <v-btn
      color="purple"
      class="mt-3"
      @click="buscarTagsUsuario"
    >
      Buscar tags
    </v-btn>

    <v-data-table
      class="mt-4"
      :headers="headersTags"
      :items="tagsUsuario"
    />

  </v-card>

</v-container>

</template>

<script setup>
import { ref, onMounted } from 'vue';

import {
  buscarTareasPorTags,
  buscarAdminTareasPorTags,
  buscarUsuariosPorTags,
  getUsuarios,
  getTagsPorUsuario
} from '@/services/api';

const usuario = ref(null);

const tagsTareas = ref([]);
const tagsUsuarios = ref([]);

const tareas = ref([]);
const usuarios = ref([]);

const listaUsuarios = ref([]);

const usuarioSeleccionado = ref(null);

const tagsUsuario = ref([]);

const headersTareas = [
  {
    title:'Título',
    key:'titulo'
  }
];

const headersUsuarios = [
  {
    title:'Email',
    key:'email'
  }
];

const headersTags = [
  {
    title:'Tag',
    key:'nombre'
  }
];

onMounted(async ()=>{

  const me = await fetch(
    'https://localhost:3001/auth/me',
    {
      credentials:'include'
    }
  );

  usuario.value =
    await me.json();

  console.log(usuario.value);

  if(usuario.value?.rol === 'ADMIN'){

    listaUsuarios.value =
      await getUsuarios();
  }
});

async function buscarTareas(){

  if(usuario.value?.rol === 'ADMIN'){

    tareas.value =
      await buscarAdminTareasPorTags(
        tagsTareas.value
      );

  }else{

    tareas.value =
      await buscarTareasPorTags(
        tagsTareas.value
      );
  }
}

async function buscarUsuarios(){

  usuarios.value =
    await buscarUsuariosPorTags(
      tagsUsuarios.value
    );
}

async function buscarTagsUsuario(){

  tagsUsuario.value =
    await getTagsPorUsuario(
      usuarioSeleccionado.value
    );
}
</script>