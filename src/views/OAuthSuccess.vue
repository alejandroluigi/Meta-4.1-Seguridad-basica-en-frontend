<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-progress-circular indeterminate />
  </v-container>
</template>

<script>
export default {

  async mounted() {

    const token = new URLSearchParams(
      window.location.search
    ).get('token');

    // Si no viene token
    if (!token) {
      this.$router.push('/login');
      return;
    }

    // Guardar token
    localStorage.setItem('token', token);

    try {

      // Verificar usuario contra backend
      const res = await fetch(
        'https://localhost:3001/auth/me',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      // Si backend rechaza
      if (!res.ok) {

        localStorage.removeItem('token');

        alert('Usuario no autorizado');

        this.$router.push('/login');

        return;
      }

      // Usuario válido
      this.$router.push('/dashboard');

    } catch (error) {

      console.error(error);

      localStorage.removeItem('token');

      this.$router.push('/login');
    }
  }
}
</script>