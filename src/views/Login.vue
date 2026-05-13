<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-card class="pa-6" max-width="400">
      <v-card-title class="text-h6 text-center">
        Iniciar sesión
      </v-card-title>

      <v-card-actions class="justify-center">
        <v-btn
          color="red"
          dark
          @click="loginGoogle"
        >
          <v-icon left>mdi-google</v-icon>
          Continuar con Google
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script>
export default {
  methods: {
    loginGoogle() {
      window.location.href = 'https://localhost:3001/auth/google/login';
    }
  }
}
</script>