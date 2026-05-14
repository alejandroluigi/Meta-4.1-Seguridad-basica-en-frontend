<!-- Usuarios.vue -->
<template>
  <v-container>

    <h2 class="mb-4">Usuarios</h2>

    <!-- BOTÓN CREAR -->
    <v-btn color="primary" @click="dialog = true">
      Crear Usuario
    </v-btn>

    <v-data-table
      class="mt-4"
      :headers="headers"
      :items="usuarios"
    >

      <template v-slot:item.activo="{ item }">
        <v-chip :color="item.activo ? 'green' : 'red'">
          {{ item.activo ? 'Activo' : 'Inactivo' }}
        </v-chip>
      </template>

      <template v-slot:item.acciones="{ item }">

        <v-btn size="small" color="green" @click="activar(item.id)">
          Activar
        </v-btn>

        <v-btn size="small" color="orange" class="ml-2" @click="desactivar(item.id)">
          Desactivar
        </v-btn>

        <v-btn size="small" color="red" class="ml-2" @click="eliminar(item.id)">
          Eliminar
        </v-btn>

      </template>

    </v-data-table>

    <!-- DIALOG CREAR USUARIO -->
    <v-dialog v-model="dialog" max-width="400">

      <v-card>

        <v-card-title>
          Crear usuario
        </v-card-title>

        <v-card-text>

          <v-text-field
            v-model="usuario.email"
            label="Email"
          />

          <v-text-field
            v-model="usuario.password"
            label="Password"
            type="password"
          />

        </v-card-text>

        <v-card-actions>

          <v-btn @click="dialog = false">
            Cancelar
          </v-btn>

          <v-btn color="primary" @click="crearUsuario">
            Guardar
          </v-btn>

        </v-card-actions>

      </v-card>

    </v-dialog>

  </v-container>
</template>

<script>
import {
  getUsuarios,
  activarUsuario,
  desactivarUsuario,
  deleteUsuario,
  register
} from '@/services/api';

export default {

  data() {
    return {

      usuarios: [],
      dialog: false,

      usuario: {
        email: '',
        password: ''
      },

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
    },

    async crearUsuario() {
      await register(this.usuario);

      this.dialog = false;

      this.usuario = {
        email: '',
        password: ''
      };

      this.cargar();
    }
  }
}
</script>