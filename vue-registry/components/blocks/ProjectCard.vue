<template>
  <Card class="project-card">
    <CardHeader class="project-card__header">
      <div class="project-card__title-group">
        <span v-if="kind" class="project-card__kind">{{ kind }}</span>
        <CardTitle>{{ title }}</CardTitle>
      </div>
      <Badge v-if="status" :variant="status.tone ?? 'primary'">{{ status.label }}</Badge>
    </CardHeader>

    <p v-if="description" class="project-card__description">{{ description }}</p>

    <CardContent v-if="metrics && metrics.length > 0" class="project-card__content">
      <div class="project-card__metrics">
        <div
          v-for="(metric, index) in metrics"
          :key="metric.label"
          :class="['project-card__metric', index < metrics.length - 1 && 'project-card__metric--border']"
        >
          <strong>{{ metric.value }}</strong>
          <span>{{ metric.label }}</span>
        </div>
      </div>
    </CardContent>

    <div v-if="tags && tags.length > 0" class="project-card__tags">
      <Badge v-for="tag in tags" :key="tag">{{ tag }}</Badge>
    </div>

    <CardFooter v-if="cta" class="project-card__footer">
      <Button v-if="cta.href" variant="outline" size="sm" as="a" :href="cta.href">
        {{ cta.label }}
      </Button>
      <Button v-else variant="outline" size="sm" @click="$emit('action')">
        {{ cta.label }}
      </Button>
    </CardFooter>
  </Card>
</template>

<script setup lang="ts">
import Card from '../ui/Card.vue'
import CardHeader from '../ui/CardHeader.vue'
import CardTitle from '../ui/CardTitle.vue'
import CardContent from '../ui/CardContent.vue'
import CardFooter from '../ui/CardFooter.vue'
import Badge from '../ui/Badge.vue'
import Button from '../ui/Button.vue'
import type { BadgeVariant, ProjectCardMetric } from '../../lib/types'

interface ProjectCardStatus {
  label: string
  tone?: BadgeVariant
}

interface ProjectCardCta {
  label: string
  href?: string
}

interface Props {
  title: string
  status?: ProjectCardStatus
  kind?: string
  description?: string
  metrics?: ProjectCardMetric[]
  tags?: string[]
  cta?: ProjectCardCta
}

withDefaults(defineProps<Props>(), {
  status: undefined,
  kind: '',
  description: '',
  metrics: undefined,
  tags: undefined,
  cta: undefined,
})

defineEmits<{ action: [] }>()
</script>

<style scoped>
.project-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0;
}
.project-card__header {
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.project-card__title-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.project-card__kind {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .07em;
  text-transform: uppercase;
  color: var(--muted-foreground);
}
.project-card__description {
  margin: 0;
  padding-inline: 24px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-soft, var(--muted-foreground));
}
.project-card__content {
  padding-block: 0;
}
.project-card__metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 1px solid var(--border);
}
.project-card__metric {
  padding: 10px;
}
.project-card__metric--border { border-right: 1px solid var(--border); }
.project-card__metric strong {
  display: block;
  margin-bottom: 4px;
  font-family: var(--font-display, var(--font-body, 'Inter', system-ui, sans-serif));
  font-size: 18px;
  line-height: 1;
  color: var(--foreground);
}
.project-card__metric span {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--muted-foreground);
}
.project-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-inline: 24px;
}
.project-card__footer {
  margin-top: auto;
}
</style>
