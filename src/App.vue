<script setup>
import EmployeesTable from './modules/employees/components/EmployeesTable.vue'
import EmployeeForm from './modules/employees/components/EmployeeForm.vue'
</script>

<template>
  <div class="app">
    <h1>Сотрудники</h1>
    <EmployeesTable />
    <EmployeeForm />
  </div>
</template>

<style scoped>
.app {
  max-width: 900px;
  margin: 20px auto;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}
</style>
<style>
* {
  font-family: Arial, sans-serif;
}
</style>