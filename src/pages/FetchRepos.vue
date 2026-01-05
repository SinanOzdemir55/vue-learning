<script setup lang="ts">
import { onMounted } from "vue";
import { useRepoCommits } from "../composables/useRepoCommits";

const { commits, isLoading, error, load } = useRepoCommits({
  owner: "vuejs",
  repo: "core",
  perPage: 3,
  sha: "main",
});

onMounted(() => load());
</script>

<template>
  <div>
    <button @click="load()" :disabled="isLoading">Refresh</button>

    <p v-if="isLoading">Loading...</p>
    <p v-else-if="error">Error: {{ error }}</p>

    <ul v-else>
      <li v-for="c in commits" :key="c.sha">
        <a :href="c.html_url" target="_blank" rel="noreferrer">
          {{ c.sha.slice(0, 7) }}
        </a>
        — {{ c.commit.author.name }} — {{ c.commit.message }}
      </li>
    </ul>
  </div>
</template>
