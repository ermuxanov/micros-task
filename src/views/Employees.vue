<script setup>
import { computed, onMounted } from "vue";
import { useEmployeesStore } from "@/store/employees";

const employeesStore = useEmployeesStore();

const headers = [
  { title: "ID", key: "id" },
  { title: "ФИО", key: "fullName" },
  { title: "Дата рождения", key: "birthDate" },
  { title: "Паспорт", key: "passport" },
  { title: "Пол", key: "gender" },
  { title: "Активность", key: "active" },
];

function genderLabel(value) {
  switch (value) {
    case "male":
      return "Мужской";
    case "female":
      return "Женский";
    default:
      return "Не указан";
  }
}

const pageCount = computed(() => Math.ceil(employeesStore.total / employeesStore.perPage));

onMounted(() => {
  employeesStore.fetchEmployees(employeesStore.page);
});
</script>
<template>
  <v-container>
    <h2 class="mb-4">Сотрудники</h2>
    <v-data-table
      :headers="headers"
      :items="employeesStore.list"
      :items-per-page="employeesStore.perPage"
      :page="employeesStore.page"
      class="elevation-1"
      :server-items-length="employeesStore.total"
    >
      <template #item.fullName="{ item }"> {{ item.firstName }} {{ item.lastName }} </template>

      <template #item.gender="{ item }">
        <v-chip :color="item.gender === 'male' ? 'blue' : item.gender === 'female' ? 'pink' : 'grey'" size="small" dark>
          {{ genderLabel(item.gender) }}
        </v-chip>
      </template>

      <template #item.active="{ item }">
        <v-icon :color="item.active ? 'green' : 'red'">
          {{ item.active ? "mdi-check-circle" : "mdi-close-circle" }}
        </v-icon>
      </template>

      <template #bottom>
        <v-pagination
          v-model="employeesStore.page"
          :length="pageCount"
          total-visible="7"
          class="my-4"
          @update:modelValue="employeesStore.fetchEmployees"
        />
      </template>
    </v-data-table>
  </v-container>
</template>
