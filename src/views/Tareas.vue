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

<script>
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
  getTags
} from '@/services/api';

export default {

  data() {
    return {

      tareas: [],
      tags: [],
      personas: [],

      todosLosTags: [],

      texto: '',

      dialog: false,
      dialogTags: false,

      editando: false,

      tareaSeleccionada: null,

      tarea: {
        titulo: '',
        completada: false
      },

      headers: [
        { title: 'ID', key: 'id' },
        { title: 'Título', key: 'titulo' },
        { title: 'Completada', key: 'completada' },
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
        titulo: '',
        completada: false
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

        await updateTarea(
          this.tarea.id,
          this.tarea
        );

      } else {

        await createTarea(this.tarea);
      }

      this.dialog = false;

      this.cargar();
    },

    async eliminar(id) {

      if (!confirm('¿Eliminar tarea?'))
        return;

      await deleteTarea(id);

      this.cargar();
    },

    async abrirDialogTags(tareaId) {

      this.tareaSeleccionada = tareaId;

      this.todosLosTags = await getTags();

      this.dialogTags = true;
    },

    async asignarTag(tagId) {

      await addTagToTarea(
        this.tareaSeleccionada,
        tagId
      );

      this.dialogTags = false;

      this.verTags(this.tareaSeleccionada);
    },

    async verTags(id) {

      this.tareaSeleccionada = id;

      const data = await getTareaTags(id);

      this.tags = data.Tags || [];
    },

    async verPersonas(id) {

      const data = await getTareaPersona(id);

      this.personas = data.persona
        ? [data.persona]
        : [];
    },

    async quitarTag(tareaId, tagId) {

      await removeTagFromTarea(
        tareaId,
        tagId
      );

      this.verTags(tareaId);
    }
  }
}
</script>