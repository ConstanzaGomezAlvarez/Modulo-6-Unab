<template>
  <div class="container py-5">
    <h1 class="text-center mb-4">{{ $t("title") }}</h1>

    <Form
      v-model:name="form.name"
      v-model:email="form.email"
      v-model:age="form.age"
      @clear="resetForm"
    />

    <Summary
      v-if="isComplete"
      :name="form.name"
      :email="form.email"
      :age="form.age"
      @clear="resetForm"
    />
  </div>
</template>

<script setup>
import { reactive, computed } from "vue"
import Form from "./components/Form.vue"
import Summary from "./components/Summary.vue"

const form = reactive({
  name: "",
  email: "",
  age: ""
})

const resetForm = () => {
  form.name = ""
  form.email = ""
  form.age = ""
}

const isComplete = computed(() => {
  const nameValid = form.name.trim().length >= 2
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
  const ageValid = Number.isInteger(+form.age) && form.age >= 18 && form.age <= 120
  return nameValid && emailValid && ageValid
})
</script>