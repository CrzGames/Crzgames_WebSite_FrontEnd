<template>
  <main class="error-page">
    <!-- Contenue -->
    <div class="content">
      <!-- Titre de l'erreur -->
      <h1 class="error-title">404</h1>
      <!-- Message d'erreur -->
      <p class="error-message">Page not found</p>
      <!-- Lien de retour à la page d'accueil -->
      <RouterLink class="home-link" to="/">Return to Home</RouterLink>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.error-page {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #1f1f1f;
  color: #fff;
}

.content {
  text-align: center;
}

.error-title {
  font-size: 5rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.error-message {
  font-size: 1.5rem;
  margin-bottom: 2rem;
}

.home-link {
  display: inline-block;
  background-color: rgb(224 161 0);
  color: black;
  padding: 0.5rem 1.5rem;
  border-radius: 0.25rem;
  text-decoration: none;
  transition: background-color 0.3s;
}
</style>
