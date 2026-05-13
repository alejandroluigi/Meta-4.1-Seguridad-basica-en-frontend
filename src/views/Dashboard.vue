<template>
  <v-container>

    <h1 class="mb-6">Dashboard</h1>

    <v-row>

      <!-- PERSONAS -->
      <v-col cols="12" md="3">
        <v-card
          class="pa-4 text-center"
          elevation="4"
        >
          <v-card-title>
            👤 Personas
          </v-card-title>

          <v-card-text>
            CRUD de personas
          </v-card-text>

          <v-card-actions>
            <v-btn
              block
              color="primary"
              @click="$router.push('/personas')"
            >
              Abrir
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>

      <!-- TAREAS -->
      <v-col cols="12" md="3">
        <v-card
          class="pa-4 text-center"
          elevation="4"
        >
          <v-card-title>
            📋 Tareas
          </v-card-title>

          <v-card-text>
            CRUD y búsqueda
          </v-card-text>

          <v-card-actions>
            <v-btn
              block
              color="green"
              @click="$router.push('/tareas')"
            >
              Abrir
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>

      <!-- TAGS -->
      <v-col cols="12" md="3">
        <v-card
          class="pa-4 text-center"
          elevation="4"
        >
          <v-card-title>
            🏷️ Tags
          </v-card-title>

          <v-card-text>
            Administración de tags
          </v-card-text>

          <v-card-actions>
            <v-btn
              block
              color="purple"
              @click="$router.push('/tags')"
            >
              Abrir
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>

      <!-- USUARIOS -->
      <v-col cols="12" md="3">
        <v-card
          class="pa-4 text-center"
          elevation="4"
        >
          <v-card-title>
            👥 Usuarios
          </v-card-title>

          <v-card-text>
            Activar y desactivar usuarios
          </v-card-text>

          <v-card-actions>
            <v-btn
              block
              color="orange"
              @click="$router.push('/usuarios')"
            >
              Abrir
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>

    </v-row>

    <!-- LOGOUT -->
    <v-row class="mt-8">
      <v-col>
        <v-btn
          color="red"
          @click="logout"
        >
          Cerrar sesión
        </v-btn>
      </v-col>
    </v-row>

  </v-container>
</template>

<script>
export default {
  methods: {
    logout() {
      localStorage.removeItem('token');
      this.$router.push('/login');
    }
  }
}
</script>