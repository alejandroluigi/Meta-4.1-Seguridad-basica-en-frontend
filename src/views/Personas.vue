<!-- Personas.vue -->
<template>
  <v-container>

    <h2 class="mb-4">Personas</h2>

    <v-btn color="primary" @click="abrirDialog">
      Nueva Persona
    </v-btn>

    <v-data-table
      class="mt-4"
      :headers="headers"
      :items="personas"
    >

      <template v-slot:item.acciones="{ item }">

        <v-btn icon @click="editar(item)">
          ✏️
        </v-btn>

        <v-btn icon color="red" @click="eliminarPersona(item.id)">
          🗑️
        </v-btn>

        <v-btn icon color="green" @click="agregarTarea(item.id)">
          📋
        </v-btn>

        <v-btn icon color="blue" @click="verTareas(item.id)">
          📄
        </v-btn>

        <v-btn icon color="purple" @click="verTags(item.id)">
          🏷️
        </v-btn>

      </template>

    </v-data-table>

    <!-- TAREAS -->
    <v-card class="mt-5" v-if="tareas.length">

      <v-card-title>Tareas</v-card-title>

      <v-list>

        <v-list-item
          v-for="t in tareas"
          :key="t.id"
        >

          {{ t.titulo }}

          <v-btn
            size="small"
            color="red"
            class="ml-4"
            @click="removerTarea(personaSeleccionada, t.id)"
          >
            Quitar
          </v-btn>

        </v-list-item>

      </v-list>

    </v-card>

    <!-- TAGS -->
    <v-card class="mt-5" v-if="tags.length">

      <v-card-title>Tags</v-card-title>

      <v-list>

        <v-list-item
          v-for="tag in tags"
          :key="tag.id"
        >
          {{ tag.nombre }}
        </v-list-item>

      </v-list>

    </v-card>

    <!-- DIALOG -->
    <v-dialog v-model="dialog" max-width="500">

      <v-card>

        <v-card-title>
          {{ editando ? 'Editar Persona' : 'Nueva Persona' }}
        </v-card-title>

        <v-card-text>

          <v-text-field
            v-model="persona.nombre"
            label="Nombre"
          />

          <v-text-field
            v-model="persona.email"
            label="Email"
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
  getPersonas,
  createPersona,
  updatePersona,
  deletePersona,
  addTareaToPersona,
  getPersonaTareas,
  getPersonaTags,
  removeTareaFromPersona
} from '@/services/api';

export default {

  data() {
    return {

      personas: [],
      tareas: [],
      tags: [],

      dialog: false,
      editando: false,

      personaSeleccionada: null,

      persona: {
        nombre: '',
        email: ''
      },

      headers: [
        { title: 'ID', key: 'id' },
        { title: 'Nombre', key: 'nombre' },
        { title: 'Email', key: 'email' },
        { title: 'Acciones', key: 'acciones', sortable: false }
      ]
    }
  },

  mounted() {
    this.cargarPersonas();
  },

  methods: {

    async cargarPersonas() {
      this.personas = await getPersonas();
    },

    abrirDialog() {

      this.editando = false;

      this.persona = {
        nombre: '',
        email: ''
      };

      this.dialog = true;
    },

    editar(p) {

      this.editando = true;

      this.persona = { ...p };

      this.dialog = true;
    },

    async guardar() {

      if (this.editando) {

        await updatePersona(this.persona.id, this.persona);

      } else {

        await createPersona(this.persona);
      }

      this.dialog = false;

      this.cargarPersonas();
    },

    async eliminarPersona(id) {

      await deletePersona(id);

      this.cargarPersonas();
    },

    async agregarTarea(personaId) {

      const tareaId = prompt('ID de tarea');

      await addTareaToPersona(personaId, tareaId);

      alert('Tarea asignada');
    },

    async verTareas(personaId) {

      this.personaSeleccionada = personaId;

      const data = await getPersonaTareas(personaId);

      this.tareas = data.Tareas || [];
    },

    async verTags(personaId) {

      const data = await getPersonaTags(personaId);

      this.tags = [];

      if (data.Tareas) {

        data.Tareas.forEach(t => {

          if (t.Tags) {
            this.tags.push(...t.Tags);
          }

        });
      }
    },

    async removerTarea(personaId, tareaId) {

      await removeTareaFromPersona(personaId, tareaId);

      this.verTareas(personaId);
    }
  }
}
</script>