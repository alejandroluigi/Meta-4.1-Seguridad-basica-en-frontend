<template>
  <v-container>

    <v-card max-width="400" class="mx-auto pa-5">

      <v-card-title>
        Iniciar sesión
      </v-card-title>

      <v-text-field
        v-model="email"
        label="Email"
      />

      <v-text-field
        v-model="password"
        label="Password"
        type="password"
      />

      <v-btn
        block
        color="primary"
        @click="ingresar"
      >
        Ingresar
      </v-btn>

    </v-card>

  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue';

import { useRouter } from 'vue-router';

import {
  login
} from '@/services/api';

const router = useRouter();

const email = ref('');
const password = ref('');

/*onMounted(async ()=>{

  await initCSRF();
});*/

async function ingresar(){

  const data = await login({

    email: email.value,
    password: password.value
  });

  if(data.ok){

    router.push('/dashboard');
    

  }else{

    alert(data.error);
  }
}
</script>