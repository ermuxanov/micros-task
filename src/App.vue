<script setup>
import { ref, watchEffect } from "vue";

const drawer = ref(false);

const menuItems = [
  { title: "Сотрудники", to: "/employees", icon: "mdi-account-group" },
  { title: "Документы", to: "/documents", icon: "mdi-file-document" },
];

</script>

<template>
  <v-app>
    <!-- Шапка -->
    <v-app-bar app color="primary" dark>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-toolbar-title>Employee & Docs</v-toolbar-title>
    </v-app-bar>

    <!-- Боковое меню -->
    <v-navigation-drawer v-model="drawer" app>
      <v-list nav density="compact">
        <v-list-item v-for="item in menuItems" :key="item.title" :to="item.to" link>
          <v-icon start>{{ item.icon }}</v-icon>
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Контент -->
    <v-main>
      <v-container class="pa-4">
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>
