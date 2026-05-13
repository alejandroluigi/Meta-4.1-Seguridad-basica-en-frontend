<template>
  <v-container>
    <v-progress-circular indeterminate />
  </v-container>
</template>

<script>
export default {
  mounted() {
    const token = this.$route.query.token;
    
    if (token) {
      localStorage.setItem('token', token);
        this.$router.push('/dashboard');
    } else {
      this.$router.push('/login');
    }
  }
}
</script>