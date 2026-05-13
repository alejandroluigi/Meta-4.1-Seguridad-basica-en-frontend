<!-- Tareas.vue -->
<template>
  <v-container>

    <h2>Tareas</h2>

    <v-btn color="primary" @click="abrirDialog">
      Nueva Tarea
    </v-btn>

    <v-text-field
      v-model="texto"
      label="Buscar tarea"
      class="mt-4"
    />

    <v-btn @click="buscar">
      Buscar
    </v-btn>

    <v-data-table
      class="mt-4"
      :headers="headers"
      :items="tareas"
    >

      <template v-slot:item.acciones="{ item }">

        <v-btn icon @click="editar(item)">
          ✏️
        </v-btn>

        <v-btn icon color="red" @click="eliminar(item.id)">
          🗑️
        </v-btn>

        <v-btn icon color="green" @click="agregarTag(item.id)">
          🏷️
        </v-btn>

        <v-btn icon color="blue" @click="verTags(item.id)">
          📄
        </v-btn>

        <v-btn icon color="purple" @click="verPersonas(item.id)">
          👤
        </v-btn>

      </template>

    </v-data-table>

    <!-- TAGS -->
    <v-card class="mt-5" v-if="tags.length">

      <v-card-title>Tags</v-card-title>

      <v-list>

        <v-list-item
          v-for="tag in tags"
          :key="tag.id"
        >

          {{ tag.nombre }}

          <v-btn
            size="small"
            color="red"
            class="ml-4"
            @click="quitarTag(tareaSeleccionada, tag.id)"
          >
            Quitar
          </v-btn>

        </v-list-item>

      </v-list>

    </v-card>

    <!-- PERSONAS -->
    <v-card class="mt-5" v-if="personas.length">

      <v-card-title>Personas</v-card-title>

      <v-list>

        <v-list-item
          v-for="p in personas"
          :key="p.id"
        >
          {{ p.nombre }}
        </v-list-item>

      </v-list>

    </v-card>

    <!-- DIALOG -->
    <v-dialog v-model="dialog" max-width="500">

      <v-card>

        <v-card-title>
          {{ editando ? 'Editar tarea' : 'Nueva tarea' }}
        </v-card-title>

        <v-card-text>

          <v-text-field
            v-model="tarea.titulo"
            label="Título"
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

<script>
import {
  getTareas,
  createTarea,
  updateTarea,
  deleteTarea,
  buscarTarea,
  addTagToTarea,
  getTareaTags,
  getTareaPersonas,
  removeTagFromTarea
} from '@/services/api';

export default {

  data() {
    return {

      tareas: [],
      tags: [],
      personas: [],

      texto: '',

      dialog: false,
      editando: false,

      tareaSeleccionada: null,

      tarea: {
        titulo: ''
      },

      headers: [
        { title: 'ID', key: 'id' },
        { title: 'Título', key: 'titulo' },
        { title: 'Acciones', key: 'acciones', sortable: false }
      ]
    }
  },

  mounted() {
    this.cargar();
  },

  methods: {

    async cargar() {
      this.tareas = await getTareas();
    },

    async buscar() {
      this.tareas = await buscarTarea(this.texto);
    },

    abrirDialog() {

      this.editando = false;

      this.tarea = {
        titulo: ''
      };

      this.dialog = true;
    },

    editar(t) {

      this.editando = true;

      this.tarea = { ...t };

      this.dialog = true;
    },

    async guardar() {

      if (this.editando) {

        await updateTarea(this.tarea.id, this.tarea);

      } else {

        await createTarea(this.tarea);
      }

      this.dialog = false;

      this.cargar();
    },

    async eliminar(id) {

      await deleteTarea(id);

      this.cargar();
    },

    async agregarTag(tareaId) {

      const tagId = prompt('ID del tag');

      await addTagToTarea(tareaId, tagId);

      alert('Tag agregado');
    },

    async verTags(id) {

      this.tareaSeleccionada = id;

      const data = await getTareaTags(id);

      this.tags = data.Tags || [];
    },

    async verPersonas(id) {

      const data = await getTareaPersonas(id);

      this.personas = data.Personas || [];
    },

    async quitarTag(tareaId, tagId) {

      await removeTagFromTarea(tareaId, tagId);

      this.verTags(tareaId);
    }
  }
}
</script>