<script setup>
import { ref, onMounted } from "vue";

const items = ref([])

onMounted(() => {
  const load = () => {
    const saved = JSON.parse(localStorage.getItem("favourites") || "[]");
    items.value = saved;
  };

  load();

  window.addEventListener("fav-updated", load);
});

</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-6 text-white">
    <p class="text-orange-500 text-sm tracking-wide uppercase">
      Your Saved Dishes
    </p>
    <h1 class="text-3xl md:text-4xl font-bold mt-1">Favourites</h1>
    <div
      v-if="items.length === 0"
      class="flex flex-col items-center justify-center min-h-[50vh] text-gray-400"
    >
      <p class="text-lg font-semibold">No favourites yet</p>
      <p class="text-sm mt-2">Save dishes you love from the menu</p>
    </div>
    <div v-else class="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="item in items"
        :key="item.id"
        class="bg-gray-900 rounded-2xl p-4 shadow-md hover:shadow-xl transition"
      >
        <img
          :src="item.image"
          class="w-full h-40 object-cover rounded-xl mb-3"
        />
        <h2 class="text-lg font-semibold">
          {{ item.name }}
        </h2>
        <p class="text-gray-400 text-sm mt-1 line-clamp-2">
          {{ item.description }}
        </p>
        <div class="flex justify-between items-center mt-3">
          <span class="text-orange-400 font-semibold">
            Rs {{ item.price }}
          </span>
          <span class="text-red-500 text-xl">♥</span>
        </div>
      </div>
    </div>
  </div>
</template>
