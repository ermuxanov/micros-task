import { defineStore } from "pinia";

export const useDocumentsStore = defineStore("documents", {
  state: () => ({
    list: [],
    total: 0,
    page: 1,
    perPage: 10,
    employeeFilter: null,
  }),
  actions: {
    async fetchDocuments() {
      try {
        // let url = `http://localhost:5000/documents?_page=${this.page}&_limit=${this.perPage}`;
        let url = `http://localhost:5000/documents`;

        if (this.employeeFilter) {
          url += `?&employeeId=${this.employeeFilter}`;
          console.log("url with filter", url);
          
        }

        const res = await fetch(url);
        this.list = await res.json();
        // this.total = parseInt(res.headers.get("X-Total-Count"));
        this.total = this.list.length;
      } catch (err) {
        console.error("Ошибка загрузки документов:", err);
      }
    },
    setEmployeeFilter(employeeId) {
      this.employeeFilter = employeeId;
      this.page = 1;
      this.fetchDocuments();
    },
  },
});
