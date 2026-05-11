<template>
  <div class="dialog-header"><slot /></div>
</template>

<style scoped>
.dialog-header {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 24px 24px 0;
  padding-right: 48px; /* space for close button */
}
</style>
