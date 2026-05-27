<template>
  <v-container>

    <h2>Tareas</h2>

    <v-btn
      color="primary"
      @click="abrirDialog"
    >
      Nueva Tarea
    </v-btn>

    <!-- BUSCAR -->
    <v-text-field
      v-model="texto"
      label="Buscar tarea"
      class="mt-4"
    />

    <v-btn
      color="secondary"
      @click="buscar"
    >
      Buscar
    </v-btn>

    <!-- TABLA -->
    <v-data-table
      class="mt-4"
      :headers="headers"
      :items="tareas"
    >

      <!-- BOOLEAN -->
      <template v-slot:item.completada="{ item }">

        <v-chip
          :color="item.completada ? 'green' : 'red'"
          dark
        >
          {{ item.completada ? 'Sí' : 'No' }}
        </v-chip>

      </template>

      <!-- ACCIONES -->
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
          color="green"
          class="mr-2"
          @click="abrirDialogTags(item.id)"
        >
          Agregar tag
        </v-btn>

        <v-btn
          size="small"
          color="blue"
          class="mr-2"
          @click="verTags(item.id)"
        >
          Ver tags
        </v-btn>

        <v-btn
          size="small"
          color="purple"
          @click="verPersonas(item.id)"
        >
          Ver persona
        </v-btn>

      </template>

    </v-data-table>

    <!-- TAGS -->
    <v-card
      class="mt-5"
      v-if="tags.length"
    >

      <v-card-title>
        Tags relacionados
      </v-card-title>

      <v-list>

        <v-list-item
          v-for="tag in tags"
          :key="tag.id"
        >

          ID: {{ tag.id }} - {{ tag.nombre }}

          <v-btn
            size="small"
            color="red"
            class="ml-4"
            @click="quitarTag(tareaSeleccionada, tag.id)"
          >
            Quitar tag
          </v-btn>

        </v-list-item>

      </v-list>

    </v-card>

    <!-- PERSONA -->
    <v-card
      class="mt-5"
      v-if="personas.length"
    >

      <v-card-title>
        Persona relacionada
      </v-card-title>

      <v-list>

        <v-list-item
          v-for="p in personas"
          :key="p.id"
        >
          ID: {{ p.id }} - {{ p.nombre }}
        </v-list-item>

      </v-list>

    </v-card>

    <!-- DIALOG TAREA -->
    <v-dialog
      v-model="dialog"
      max-width="500"
    >

      <v-card>

        <v-card-title>
          {{ editando ? 'Editar tarea' : 'Nueva tarea' }}
        </v-card-title>

        <v-card-text>

          <!-- TITULO -->
          <v-text-field
            v-model="tarea.titulo"
            label="Título"
          />

          <!-- COMPLETADA -->
          <v-checkbox
            v-model="tarea.completada"
            label="Completada"
          />

        </v-card-text>

        <v-card-actions>

          <v-btn @click="dialog = false">
            Cancelar
          </v-btn>

          <v-btn
            color="primary"
            @click="guardar"
          >
            Guardar
          </v-btn>

        </v-card-actions>

      </v-card>

    </v-dialog>

    <!-- DIALOG TAGS -->
    <v-dialog
      v-model="dialogTags"
      max-width="500"
    >

      <v-card>

        <v-card-title>
          Seleccionar tag
        </v-card-title>

        <v-card-text>

          <v-list>

            <v-list-item
              v-for="tag in todosLosTags"
              :key="tag.id"
            >

              ID: {{ tag.id }} - {{ tag.nombre }}

              <v-btn
                color="green"
                size="small"
                class="ml-4"
                @click="asignarTag(tag.id)"
              >
                Agregar
              </v-btn>

            </v-list-item>

          </v-list>

        </v-card-text>

      </v-card>

    </v-dialog>

  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue';

import {
  getTareas,
  createTarea,
  updateTarea,
  deleteTarea,
  buscarTarea,
  addTagToTarea,
  getTareaTags,
  getTareaPersona,
  removeTagFromTarea,
  getTodosTags
} from '@/services/api';

const tareas = ref([]);

const tags = ref([]);

const personas = ref([]);

const todosLosTags = ref([]);

const texto = ref('');

const dialog = ref(false);

const dialogTags = ref(false);

const editando = ref(false);

const tareaSeleccionada = ref(null);

const tarea = ref({
  titulo:'',
  completada:false
});

const headers = [
  {
    title:'ID',
    key:'id'
  },
  {
    title:'Título',
    key:'titulo'
  },
  {
    title:'Completada',
    key:'completada'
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

  tareas.value =
    await getTareas();
}

async function buscar(){

  tareas.value =
    await buscarTarea(
      texto.value
    );
}

function abrirDialog(){

  editando.value = false;

  tarea.value = {

    titulo:'',
    completada:false
  };

  dialog.value = true;
}

function editar(t){

  editando.value = true;

  tarea.value = { ...t };

  dialog.value = true;
}

async function guardar(){

  if(editando.value){

    await updateTarea(
      tarea.value.id,
      tarea.value
    );

  }else{

    await createTarea(
      tarea.value
    );
  }

  dialog.value = false;

  cargar();
}

async function eliminar(id){

  await deleteTarea(id);

  cargar();
}

async function abrirDialogTags(id){

  tareaSeleccionada.value = id;

  todosLosTags.value =
    await getTodosTags();

  dialogTags.value = true;
}

async function asignarTag(tagId){

  await addTagToTarea(
    tareaSeleccionada.value,
    tagId
  );

  dialogTags.value = false;

  await verTags(
    tareaSeleccionada.value
  );
}

async function verTags(id){

  tareaSeleccionada.value = id;

  tags.value =
    await getTareaTags(id);
}

async function verPersonas(id){

  const data =
    await getTareaPersona(id);

  personas.value = [];

  if(data){

    personas.value = [data];
  }
}

async function quitarTag(tareaId, tagId){

  await removeTagFromTarea(
    tareaId,
    tagId
  );

  await verTags(tareaId);
}

</script>