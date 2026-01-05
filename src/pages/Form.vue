<script setup lang="ts">
import { reactive, computed } from "vue";

type FormState = {
  email: string;
  password: string;
  remember: boolean;
};

const form = reactive<FormState>({
  email: "",
  password: "",
  remember: false,
});

const emailError = computed(() => {
  const v = form.email.trim();
  if (!v) return "Email is required";
  if (!v.includes("@")) return "Email is invalid";
  return "";
});

const passwordError = computed(() => {
  if (!form.password) return "Password is required";
  if (form.password.length < 6) return "Min 6 characters";
  return "";
});

const isValid = computed(() => !emailError.value && !passwordError.value);

function submit() {
  if (!isValid.value) return;

  console.log("SUBMIT", { ...form });
  
}
</script>

<template>
  <main class="wrap">
    <header class="top">
      <h1>FORM</h1>
    </header>

    <form class="card" @submit.prevent="submit">
      <label class="field">
        <span>Email</span>
        <input v-model.trim="form.email" type="email" placeholder="you@domain.com" />
        <small v-if="emailError" class="err">{{ emailError }}</small>
      </label>

      <label class="field">
        <span>Password</span>
        <input v-model="form.password" type="password" />
        <small v-if="passwordError" class="err">{{ passwordError }}</small>
      </label>

      <label class="row">
        <input v-model="form.remember" type="checkbox" />
        <span>Remember me</span>
      </label>

      <button type="submit" :disabled="!isValid">Submit</button>
    </form>
  </main>
</template>

<style scoped>
.wrap { max-width: 520px; margin: 0 auto; padding: 24px; }
.card { display: grid; gap: 14px; padding: 16px; border: 1px solid #eee; border-radius: 10px; }
.field { display: grid; gap: 6px; }
.row { display: flex; gap: 10px; align-items: center; }
.err { color: #b00020; }
button { padding: 10px 14px; }
</style>
