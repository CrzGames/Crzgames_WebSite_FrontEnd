<template>
  <main class="maintenance-page">
    <!-- Content -->
    <div class="content">
      <!-- Title -->
      <h1 class="maintenance-title">Site maintenance in progress</h1>
      <!-- Message -->
      <p class="maintenance-message">
        We are currently performing an update to improve our services. <br />
        Please check back soon. <br />
        Thank you for your patience and understanding.
      </p>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.maintenance-page {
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

.maintenance-title {
  font-size: 5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  color: rgb(224 161 0);
}

.maintenance-message {
  font-size: 1.5rem;
  margin-bottom: 2rem;
}
</style>
