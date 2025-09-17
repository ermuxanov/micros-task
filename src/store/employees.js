import { defineStore } from "pinia";

export const useEmployeesStore = defineStore("employees", {
  state: () => ({
    list: [],
    total: 0,
    page: 1,
    perPage: 10,
  }),
  actions: {
    async fetchEmployees() {
      try {
        // let url = `http://localhost:5000/employees?_page=${this.page}&_limit=${this.perPage}`;
        let url = `http://localhost:5000/employees`;
        const res = await fetch(url);
        this.list = await res.json();
        
        // this.total = parseInt(res.headers.get("X-Total-Count"));
        this.total = this.list.length;
      } catch (err) {
        console.error("Ошибка загрузки сотрудников:", err);
      }
    },
  },
});
