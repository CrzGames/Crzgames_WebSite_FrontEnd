<template>
  <main class="backend-unavailable-page">
    <div class="content">
      <h1 class="backend-unavailable-title">Backend temporarily unavailable</h1>
      <p class="backend-unavailable-message">
        Our servers are currently unavailable or under heavy load. <br />
        Please try again in a few minutes.
      </p>
      <button class="retry-button" type="button" @click="reloadPage">Try again</button>
    </div>
  </main>
</template>

<script lang="ts" setup>
const reloadPage: () => void = (): void => {
  window.location.reload()
}
</script>

<style lang="scss" scoped>
.backend-unavailable-page {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #0f172a;
  color: #fff;
}

.content {
  text-align: center;
}

.backend-unavailable-title {
  margin-bottom: 1rem;
  font-size: 4rem;
  font-weight: 700;
  color: rgb(224 161 0);
}

.backend-unavailable-message {
  margin-bottom: 2rem;
  font-size: 1.25rem;
  line-height: 1.8rem;
}

.retry-button {
  cursor: pointer;
  border: none;
  border-radius: 10px;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: #111827;
  background: rgb(224 161 0);
  transition: filter 0.2s ease;
}

.retry-button:hover {
  filter: brightness(1.05);
}
</style>
