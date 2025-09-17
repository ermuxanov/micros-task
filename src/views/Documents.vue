<script setup>
import { computed, onMounted, watch } from "vue";
import { useDocumentsStore } from "@/store/documents";
import { useEmployeesStore } from "@/store/employees";

const documentsStore = useDocumentsStore();
const employeesStore = useEmployeesStore();

// Заголовки таблицы
const headers = [
  { title: "ID", key: "id" },
  { title: "Тип", key: "type" },
  { title: "Номер", key: "number" },
  { title: "Дата", key: "date" },
  { title: "Описание", key: "description" },
  { title: "Тип счёт-фактуры", key: "invoiceType" },
  { title: "Доверенное лицо", key: "authorizedPerson" },
];

// Опции для фильтра сотрудников
const employeeOptions = computed(() =>
  employeesStore.list.map((emp) => ({
    id: emp.id,
    label: `${emp.firstName} ${emp.lastName}`,
  }))
);

// Кол-во страниц
const pageCount = computed(() => Math.ceil(documentsStore.total / documentsStore.perPage));

onMounted(() => {
  documentsStore.fetchDocuments();
});

watch(
  () => documentsStore.page,
  () => {
    documentsStore.fetchDocuments();
  }
);
</script>

<template>
  <v-container>
    <h2 class="mb-4">Документы</h2>

    <!-- Фильтр по сотруднику -->
    <v-select
      v-model="documentsStore.employeeFilter"
      :items="employeeOptions"
      item-title="label"
      item-value="id"
      label="Фильтр по сотруднику"
      clearable
      class="mb-4"
      @update:modelValue="documentsStore.setEmployeeFilter"
    />

    <!-- Таблица документов -->
    <v-data-table
      :headers="headers"
      :items="documentsStore.list"
      :loading="documentsStore.loading"
      :items-per-page="documentsStore.perPage"
      :page="documentsStore.page"
      :server-items-length="documentsStore.total"
      class="elevation-1"
    >
      <!-- Тип документа -->
      <template #item.type="{ item }">
        {{ item.type === "invoice" ? "Счёт-фактура" : "Доверенность" }}
      </template>

      <!-- Тип счёт-фактуры -->
      <template #item.invoiceType="{ item }">
        <span v-if="item.type === 'invoice'">
          {{ item.invoiceType === "standard" ? "Стандартная" : "Дополнительная" }}
        </span>
        <span v-else>—</span>
      </template>

      <!-- Доверенное лицо -->
      <template #item.authorizedPerson="{ item }">
        <span v-if="item.type === 'powerOfAttorney'">{{ item.authorizedPerson }}</span>
        <span v-else>—</span>
      </template>

      <!-- Лоадер -->
      <template #loading>
        <v-skeleton-loader type="table" />
      </template>

      <!-- Пагинация -->
      <template #bottom>
        <v-pagination v-model="documentsStore.page" :length="pageCount" total-visible="7" class="my-4" />
      </template>
    </v-data-table>
  </v-container>
</template>

<style lang="scss" scoped></style>
