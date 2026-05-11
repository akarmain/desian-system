<template>
  <p class="card-description">
    <slot />
  </p>
</template>

<style scoped>
.card-description {
  font-size: 14px;
  color: var(--muted-foreground, var(--muted));
  line-height: 1.5;
  margin: 0;
}
</style>
