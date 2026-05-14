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

<script>
import {
  getTags,
  getTagPersonas,
  getTagTareas,
  createTag,
  updateTag,
  deleteTag
} from '@/services/api';

export default {

  data() {
    return {

      tags: [],
      personas: [],
      tareas: [],

      dialog: false,
      editando: false,

      tag: {
        nombre: ''
      },

      headers: [
        { title: 'ID', key: 'id' },
        { title: 'Nombre', key: 'nombre' },
        { title: 'Acciones', key: 'acciones', sortable: false }
      ]
    }
  },

  mounted() {
    this.cargar();
  },

  methods: {

    async cargar() {
      this.tags = await getTags();
    },

    abrirDialog() {

      this.editando = false;

      this.tag = {
        nombre: ''
      };

      this.dialog = true;
    },

    editar(t) {

      this.editando = true;

      this.tag = { ...t };

      this.dialog = true;
    },

    async guardar() {

      if (this.editando) {
        await updateTag(this.tag.id, this.tag);
      } else {
        await createTag(this.tag);
      }

      this.dialog = false;

      this.cargar();
    },

    async eliminar(id) {

      if (!confirm('¿Eliminar tag?')) return;

      await deleteTag(id);

      this.cargar();
    },

    async verPersonas(id) {

      const data = await getTagPersonas(id);

      const mapa = new Map();

      if (data.Tareas) {

        data.Tareas.forEach(t => {

          if (t.persona) {
            mapa.set(t.persona.id, t.persona);
          }

        });
      }

      this.personas = [...mapa.values()];
    },

    async verTareas(id) {

      const data = await getTagTareas(id);

      this.tareas = data.Tareas || [];
    }
  }
}
</script>