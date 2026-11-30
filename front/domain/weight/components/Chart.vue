<script setup lang="ts">
import { CHART_MARGIN } from '../constants';

const {
  viewBox,
  hasTrend,
  rawPoints,
  trendPath,
  trendLength,
  bandPolygon,
  yTicks,
  xTicks,
  chartLabel,
} = useWeightChartView();
</script>

<template>
  <div class="rise rounded-2xl border border-default bg-elevated/40 p-4 sm:p-5">
    <h2 class="mb-1 text-lg font-semibold">{{ $t('weight.chart.title') }}</h2>

    <p v-if="!hasTrend" class="py-6 text-center text-sm text-muted">
      {{ $t('weight.chart.notEnoughData') }}
    </p>

    <template v-else>
      <svg
        :viewBox="`0 0 ${CHART_MARGIN.left + viewBox.width} ${CHART_MARGIN.top + viewBox.height + CHART_MARGIN.bottom}`"
        role="img"
        :aria-label="chartLabel"
        class="w-full"
      >
        <g :transform="`translate(${CHART_MARGIN.left}, ${CHART_MARGIN.top})`">
          <line
            v-for="tick in yTicks"
            :key="`grid-${tick.y}`"
            x1="0"
            :x2="viewBox.width"
            :y1="tick.y"
            :y2="tick.y"
            class="stroke-default"
            stroke-width="1"
          />

          <polygon v-if="bandPolygon !== ''" :points="bandPolygon" class="fill-warning/15" />

          <polyline
            v-if="rawPoints.length > 1"
            :points="rawPoints.map((point) => `${point.x},${point.y}`).join(' ')"
            fill="none"
            class="stroke-muted"
            stroke-width="1.5"
            opacity="0.6"
          />
          <circle
            v-for="(point, index) in rawPoints"
            :key="`raw-${index}`"
            :cx="point.x"
            :cy="point.y"
            r="2.5"
            class="fill-default stroke-muted"
            stroke-width="1.5"
          />

          <path
            :d="trendPath"
            fill="none"
            class="trend-line stroke-primary"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            :style="{ '--trend-length': `${trendLength}px` }"
          />
        </g>

        <text
          v-for="tick in yTicks"
          :key="`y-label-${tick.y}`"
          :x="CHART_MARGIN.left - 6"
          :y="CHART_MARGIN.top + tick.y"
          text-anchor="end"
          dominant-baseline="middle"
          class="fill-muted tabular-nums"
          font-size="9"
        >
          {{ tick.label }}
        </text>

        <text
          v-for="tick in xTicks"
          :key="`x-label-${tick.x}`"
          :x="CHART_MARGIN.left + tick.x"
          :y="CHART_MARGIN.top + viewBox.height + 16"
          :text-anchor="tick.anchor"
          class="fill-muted"
          font-size="9"
        >
          {{ tick.label }}
        </text>
      </svg>

      <dl class="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted">
        <div class="flex items-center gap-1.5">
          <span class="size-2.5 rounded-full border border-muted bg-default" aria-hidden="true" />
          <dt>{{ $t('weight.chart.rawLabel') }}</dt>
        </div>
        <div class="flex items-center gap-1.5">
          <span class="h-0.5 w-3 rounded-full bg-primary" aria-hidden="true" />
          <dt>{{ $t('weight.chart.trendLabel') }}</dt>
        </div>
        <div class="flex items-center gap-1.5">
          <span class="size-2.5 rounded-full bg-warning/40" aria-hidden="true" />
          <dt>{{ $t('weight.chart.targetLabel') }}</dt>
        </div>
      </dl>
    </template>
  </div>
</template>

<style scoped>
.trend-line {
  stroke-dasharray: var(--trend-length);
  stroke-dashoffset: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .trend-line {
    stroke-dashoffset: var(--trend-length);
    animation: trend-draw 1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  @keyframes trend-draw {
    to {
      stroke-dashoffset: 0;
    }
  }
}
</style>
