<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const activeSrc = ref<string | null>(null);
const activeAlt = ref("");
let previousOverflow = "";

function close() {
  if (!activeSrc.value) return;
  activeSrc.value = null;
  activeAlt.value = "";
  document.body.style.overflow = previousOverflow;
}

function onDocClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null;
  if (!target) return;
  const img = target.closest(".vp-doc img") as HTMLImageElement | null;
  if (!img || img.closest("a")) return;

  previousOverflow = document.body.style.overflow;
  activeSrc.value = img.currentSrc || img.src;
  activeAlt.value = img.alt || "";
  document.body.style.overflow = "hidden";
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    close();
  }
}

onMounted(() => {
  document.addEventListener("click", onDocClick);
  window.addEventListener("keydown", onKeyDown);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", onDocClick);
  window.removeEventListener("keydown", onKeyDown);
  if (activeSrc.value) {
    document.body.style.overflow = previousOverflow;
  }
});
</script>

<template>
  <Teleport to="body">
    <Transition name="ab-lightbox">
      <div
        v-if="activeSrc"
        class="ab-lightbox-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="activeAlt || 'Image preview'"
        @click="close"
      >
        <button
          type="button"
          class="ab-lightbox-close"
          aria-label="Close preview"
          @click.stop="close"
        >
          ✕
        </button>
        <figure class="ab-lightbox-figure">
          <img :src="activeSrc" :alt="activeAlt" class="ab-lightbox-img" />
          <figcaption v-if="activeAlt" class="ab-lightbox-caption">
            {{ activeAlt }}
          </figcaption>
        </figure>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.ab-lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(15, 23, 42, 0.86);
  cursor: zoom-out;
}

.ab-lightbox-close {
  position: fixed;
  top: 16px;
  right: 20px;
  width: 38px;
  height: 38px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 8px;
  background: #131c2b;
  color: #ffffff;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.16s ease, border-color 0.16s ease;
}

.ab-lightbox-close:hover {
  background: #0581fa;
  border-color: #0581fa;
}

.ab-lightbox-figure {
  margin: 0;
  max-width: 94vw;
  max-height: 92vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.ab-lightbox-img {
  display: block;
  max-width: 94vw;
  max-height: 86vh;
  width: auto;
  height: auto;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.45);
  background: #ffffff;
  cursor: zoom-out;
}

.ab-lightbox-caption {
  color: #e2e8f0;
  font-size: 13.5px;
  line-height: 1.5;
  text-align: center;
  max-width: 820px;
}

.ab-lightbox-enter-active,
.ab-lightbox-leave-active {
  transition: opacity 0.16s ease;
}

.ab-lightbox-enter-from,
.ab-lightbox-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .ab-lightbox-enter-active,
  .ab-lightbox-leave-active,
  .ab-lightbox-close {
    transition: none;
  }
}
</style>
