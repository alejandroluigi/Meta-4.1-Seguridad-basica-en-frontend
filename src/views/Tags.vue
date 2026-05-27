<template>
  <v-container>

    <h2>Tags</h2>

    <v-btn color="primary" @click="abrirDialog">
      Nuevo Tag
    </v-btn>

    <v-data-table
      class="mt-4"
      :headers="headers"
      :items="tags"
    >

      <template v-slot:item.acciones="{ item }">

        <v-btn
          size="small"
          color="orange"
          class="mr-2"
          @click="editar(item)"
        >
          Editar
        </v-btn>

        <v-btn
          size="small"
          color="red"
          class="mr-2"
          @click="eliminar(item.id)"
        >
          Eliminar
        </v-btn>

        <v-btn
          size="small"
          color="blue"
          class="mr-2"
          @click="verPersonas(item.id)"
        >
          Ver personas
        </v-btn>

        <v-btn
          size="small"
          color="green"
          @click="verTareas(item.id)"
        >
          Ver tareas
        </v-btn>

      </template>

    </v-data-table>

    <!-- PERSONAS -->
    <v-card class="mt-5" v-if="personas.length">

      <v-card-title>Personas</v-card-title>

      <v-list>

        <v-list-item
          v-for="p in personas"
          :key="p.id"
        >
          ID: {{ p.id }} - {{ p.nombre }}
        </v-list-item>

      </v-list>

    </v-card>

    <!-- TAREAS -->
    <v-card class="mt-5" v-if="tareas.length">

      <v-card-title>Tareas</v-card-title>

      <v-list>

        <v-list-item
          v-for="t in tareas"
          :key="t.id"
        >
          ID: {{ t.id }} - {{ t.titulo }}
        </v-list-item>

      </v-list>

    </v-card>

    <!-- DIALOG -->
    <v-dialog v-model="dialog" max-width="500">

      <v-card>

        <v-card-title>
          {{ editando ? 'Editar Tag' : 'Nuevo Tag' }}
        </v-card-title>

        <v-card-text>

          <v-text-field
            v-model="tag.nombre"
            label="Nombre"
          />

        </v-card-text>

        <v-card-actions>

          <v-btn @click="dialog = false">
            Cancelar
          </v-btn>

          <v-btn color="primary" @click="guardar">
            Guardar
          </v-btn>

        </v-card-actions>

      </v-card>

    </v-dialog>

  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue';

import {
  getTags,
  getTagPersonas,
  getTagTareas,
  createTag,
  updateTag,
  deleteTag
} from '@/services/api';

const tags = ref([]);
const personas = ref([]);
const tareas = ref([]);

const dialog = ref(false);

const editando = ref(false);

const tag = ref({
  nombre:''
});

const headers = [
  {
    title:'ID',
    key:'id'
  },
  {
    title:'Nombre',
    key:'nombre'
  },
  {
    title:'Acciones',
    key:'acciones',
    sortable:false
  }
];

onMounted(()=>{
  cargar();
});

async function cargar(){

  tags.value =
    await getTags();
}

function abrirDialog(){

  editando.value = false;

  tag.value = {
    nombre:''
  };

  dialog.value = true;
}

function editar(t){

  editando.value = true;

  tag.value = { ...t };

  dialog.value = true;
}

async function guardar(){

  if(editando.value){

    await updateTag(
      tag.value.id,
      tag.value
    );

  }else{

    await createTag(
      tag.value
    );
  }

  dialog.value = false;

  cargar();
}

async function eliminar(id){

  await deleteTag(id);

  cargar();
}

async function verPersonas(id){

  const data =
    await getTagPersonas(id);

  const mapa = new Map();

  if(data.Tareas){

    data.Tareas.forEach(t=>{

      if(t.persona){

        mapa.set(
          t.persona.id,
          t.persona
        );
      }
    });
  }

  personas.value =
    [...mapa.values()];
}

async function verTareas(id){

  const data =
    await getTagTareas(id);

  tareas.value =
    data.Tareas || [];
}
</script>