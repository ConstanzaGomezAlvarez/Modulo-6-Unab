<template>
  <div class="card border-start border-4 border-primary shadow-sm">
    <div class="card-body">
      <h2 class="h4">{{ $t("summary.title") }}</h2>
      <ul class="list-group list-group-flush mt-3">
        <li class="list-group-item"><strong>{{ $t("name") }}:</strong> {{ name }}</li>
        <li class="list-group-item"><strong>{{ $t("email") }}:</strong> {{ email }}</li>
        <li class="list-group-item"><strong>{{ $t("age") }}:</strong> {{ age }}</li>
      </ul>
      <button class="btn btn-outline-secondary btn-sm mt-3" @click="$emit('clear')">
        {{ $t("clear") }}
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps(["name", "email", "age"])
</script>