<!-- Usuarios.vue -->
<template>
  <v-container>

    <h2>Usuarios</h2>

    <v-data-table
      :headers="headers"
      :items="usuarios"
    >

      <template v-slot:item.activo="{ item }">

        <v-chip
          :color="item.activo ? 'green' : 'red'"
        >
          {{ item.activo ? 'Activo' : 'Inactivo' }}
        </v-chip>

      </template>

      <template v-slot:item.acciones="{ item }">

        <v-btn
          color="green"
          size="small"
          @click="activar(item.id)"
        >
          Activar
        </v-btn>

        <v-btn
          color="orange"
          size="small"
          class="ml-2"
          @click="desactivar(item.id)"
        >
          Desactivar
        </v-btn>

        <v-btn
          color="red"
          size="small"
          class="ml-2"
          @click="eliminar(item.id)"
        >
          Eliminar
        </v-btn>

      </template>

    </v-data-table>

  </v-container>
</template>

<script>
import {
  getUsuarios,
  activarUsuario,
  desactivarUsuario,
  deleteUsuario
} from '@/services/api';

export default {

  data() {
    return {

      usuarios: [],

      headers: [
        { title: 'ID', key: 'id' },
        { title: 'Email', key: 'email' },
        { title: 'Activo', key: 'activo' },
        { title: 'Acciones', key: 'acciones', sortable: false }
      ]
    }
  },

  mounted() {
    this.cargar();
  },

  methods: {

    async cargar() {
      this.usuarios = await getUsuarios();
    },

    async activar(id) {

      await activarUsuario(id);

      this.cargar();
    },

    async desactivar(id) {

      await desactivarUsuario(id);

      this.cargar();
    },

    async eliminar(id) {

      await deleteUsuario(id);

      this.cargar();
    }
  }
}
</script>