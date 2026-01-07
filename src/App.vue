<template>
  <div class="top-bar">
    <nav class="nav">
      <RouterLink to="/todos">Todos</RouterLink>
    </nav>
    <nav class="nav">
      <RouterLink to="/test">Test</RouterLink>
    </nav>

    <nav class="nav">
      <RouterLink to="/form">Form</RouterLink>
    </nav>
     <nav class="nav">
      <RouterLink to="/FetchRepos">Repos</RouterLink>
    </nav>  
    <nav class="nav">
      <RouterLink to="/Tutor">Tutor</RouterLink>
    </nav>
  </div>

  <RouterView />
</template>

<script setup lang="ts"></script>

<style scoped>
.top-bar {
  display: flex;
  background-color: #f5f5f5;
  border-bottom: 1px solid #ddd;
}
.nav {
  padding: 12px 24px;
  border-bottom: 1px solid #eee;
}
</style>
