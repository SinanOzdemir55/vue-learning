<script setup lang="ts">
import { onMounted, ref } from "vue";

const showInput = ref<boolean>(false);
const message = ref<string>("append");
const isRed = ref<boolean>(true);
const color = ref<string>("green");
onMounted(() => {
  console.log("Test page mounted");
});

function toggleRed() {
  isRed.value = !isRed.value;
}

function toggleColor() {
  color.value = color.value === "green" ? "blue" : "green";
}
</script>

<template>
  <main class="wrap">
    <header class="top">
      <h1>TEST</h1>
      <button @click="showInput = !showInput">
        {{ showInput ? "Hide" : "Show" }} Input
      </button>
    </header>

    <button @click="message += '!'">{{ message }}</button>

    <p>
      <span :title="message">
        Hover your mouse over me for a few seconds to see my dynamically bound
        title!
      </span>
    </p>

    <p :class="{ red: isRed }" @click="toggleRed">
      This should be red... but click me to toggle it.
    </p>

    <p :style="{ color }" @click="toggleColor">
      This should be green, and should toggle between green and blue on click.
    </p>

    <input v-if="showInput" type="text" />
  </main>
</template>

<style>
.red {
  color: red;
}
</style>
