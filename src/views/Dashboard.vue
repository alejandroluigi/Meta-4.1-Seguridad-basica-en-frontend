<template>
  <v-container>

    <h1 class="mb-6">
      Dashboard
    </h1>

    <v-row>

      <!-- TAREAS -->
      <v-col cols="12" md="4">

        <v-card class="pa-4 text-center">

          <v-card-title>
            📋 Mis tareas
          </v-card-title>

          <v-card-text>
            Administrar tareas personales
          </v-card-text>

          <v-btn
            block
            color="green"
            @click="$router.push('/tareas')"
          >
            Abrir
          </v-btn>

        </v-card>

      </v-col>

      <!-- TAGS -->
      <v-col cols="12" md="4">

        <v-card class="pa-4 text-center">

          <v-card-title>
            🏷️ Tags
          </v-card-title>

          <v-card-text>
            Administrar etiquetas
          </v-card-text>

          <v-btn
            block
            color="purple"
            @click="$router.push('/tags')"
          >
            Abrir
          </v-btn>

        </v-card>

      </v-col>

      <!-- USUARIOS SOLO ADMIN -->
      <v-col
        cols="12"
        md="4"
        v-if="usuario?.rol === 'ADMIN'"
      >

        <v-card class="pa-4 text-center">

          <v-card-title>
            👥 Usuarios
          </v-card-title>

          <v-card-text>
            Administración del sistema
          </v-card-text>

          <v-btn
            block
            color="orange"
            @click="$router.push('/usuarios')"
          >
            Abrir
          </v-btn>

        </v-card>

      </v-col>

      <v-col cols="12" md="4">
        
        <v-card class="pa-4 text-center">
          
          <v-card-title>
            🔍 Búsquedas
          </v-card-title>
          
          <v-card-text>
            Buscar tareas y usuarios
          </v-card-text>
          
          <v-btn
          block
          color="blue"
          @click="$router.push('/busquedas')"
          >
          Abrir
        </v-btn>
      </v-card>
    </v-col>

    </v-row>

    <v-btn
      color="red"
      class="mt-8"
      @click="logout"
    >
      Cerrar sesión
    </v-btn>

  </v-container>
</template>

<script setup>
/*import { get } from 'http';*/
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const usuario = ref(null);

onMounted(async ()=>{

  const res = await fetch(
    'https://localhost:3001/auth/me',
    {
      credentials: 'include'
    }
  );

  usuario.value = await res.json();
});

async function logout(){

  await fetch(

    'https://localhost:3001/auth/logout',
    {
      method: 'POST',
      credentials: 'include',
      headers: {
        'X-CSRF-Token': getCSRFToken()
      }
    }
  );  

  router.push('/login');
}

function getCSRFToken(){

  const cookies =
    document.cookie.split(';');

  for(const c of cookies){

    const cookie = c.trim();

    if(cookie.startsWith('csrf_token=')){

      return cookie.substring(
        'csrf_token='.length
      );
    }
  }

  return null;
}

</script>