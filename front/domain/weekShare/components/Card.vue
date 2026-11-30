<script setup lang="ts">
// The recap image itself: drawn on a canvas so it can be saved or shared as a
// picture, redrawn whenever the week, the language or the colour mode changes
// so what leaves the app always matches what is on screen.
const { menu } = defineProps<{ menu: Menu }>();

const canvasRef = useTemplateRef<HTMLCanvasElement>('canvas');
const { draw, downloadOrFail, shareOrFail } = useWeekShareCard();
const dataOf = useWeekShareCardData((): Menu => menu);

const redraw = async (): Promise<void> => {
  if (canvasRef.value === null) return;
  await draw(canvasRef.value, dataOf());
};

useCardRedraw(redraw, [(): string => menu.weekOf]);

const { download, share } = useCardExport({
  canvas: (): HTMLCanvasElement | null => canvasRef.value,
  draw: redraw,
  filename: (): string => `menu-${menu.weekOf}.png`,
  downloadOrFail,
  shareOrFail,
});

defineExpose({ download, shareCard: share });
</script>

<template>
  <canvas
    ref="canvas"
    width="1080"
    height="1350"
    class="w-full max-w-xs rounded-3xl border border-default shadow-sm"
    role="img"
    :aria-label="$t('weekShare.cardAlt')"
  />
</template>
