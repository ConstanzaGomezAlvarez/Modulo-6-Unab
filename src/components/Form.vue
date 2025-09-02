<template>
  <div class="card shadow-sm mb-4">
    <div class="card-body">
      <form @submit.prevent>
        <div class="mb-3">
          <label for="name" class="form-label">{{ $t("name") }}</label>
          <input
            id="name"
            type="text"
            class="form-control"
            v-model="internalName"
            placeholder="Ej: Constanza Gómez"
          />
          <div v-if="touched && !nameValid" class="text-danger small">
            {{ $t("errors.name") }}
          </div>
        </div>

        <div class="mb-3">
          <label for="email" class="form-label">{{ $t("email") }}</label>
          <input
            id="email"
            type="email"
            class="form-control"
            v-model="internalEmail"
            placeholder="ejemplo@dominio.com"
          />
          <div v-if="touched && !emailValid" class="text-danger small">
            {{ $t("errors.email") }}
          </div>
        </div>

        <div class="mb-3">
          <label for="age" class="form-label">{{ $t("age") }}</label>
          <input
            id="age"
            type="number"
            class="form-control"
            v-model.number="internalAge"
            placeholder="Ej: 25"
          />
          <div v-if="touched && !ageValid" class="text-danger small">
            {{ $t("errors.age") }}
          </div>
        </div>

        <div class="d-flex gap-2">
          <button type="button" class="btn btn-outline-secondary" @click="clear">
            {{ $t("clear") }}
          </button>
          <button type="button" class="btn btn-primary" @click="touched = true">
            {{ $t("validate") }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from "vue"

const props = defineProps(["name", "email", "age"])
const emits = defineEmits(["update:name", "update:email", "update:age", "clear"])

const internalName = ref(props.name)
const internalEmail = ref(props.email)
const internalAge = ref(props.age)

const touched = ref(false)

watch(internalName, (val) => emits("update:name", val))
watch(internalEmail, (val) => emits("update:email", val))
watch(internalAge, (val) => emits("update:age", val))

const nameValid = computed(() => internalName.value.trim().length >= 2)
const emailValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(internalEmail.value))
const ageValid = computed(() => Number.isInteger(+internalAge.value) && internalAge.value >= 18 && internalAge.value <= 120)

const clear = () => {
  internalName.value = ""
  internalEmail.value = ""
  internalAge.value = ""
  touched.value = false
  emits("clear")
}
</script>