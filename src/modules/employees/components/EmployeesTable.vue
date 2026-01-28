<script setup>
import { useEmployeesStore } from '../stores/employees.store'
import { storeToRefs } from 'pinia'

const store = useEmployeesStore() // образаемся к нашему хранилищу пинии
const { employees } = storeToRefs(store) // переводим свойства пинии в ref'ы, чтобы vue мог следить за изменениями

// объявляем функции для кнопок
const editEmployee = (employee) => store.openEditModal(employee)

const deleteEmployee = (id) => store.removeEmployee(id)

const createEmployee = () => store.openCreateModal()

</script>

<template>
    <div class="employees-table">
        <table>
            <thead>
                <tr>
                    <th>Имя</th>
                    <th>Фамилия</th>
                    <th>Стаж</th>
                    <th>Возраст</th>
                    <th>Адрес</th>
                    <th>Действия</th>
                </tr>
            </thead>
            <tbody>
                <!-- создаем цикл для повтора по списку сотрудников; каждому объявляем свой айди, чтобы vue различал элементы -->
                <tr v-for="employee in employees" :key="employee.id">
                    <!-- передаем значения из пинии -->
                    <td>{{ employee.firstName }}</td>
                    <td>{{ employee.lastName }}</td>
                    <td>{{ employee.experience }}</td>
                    <td>{{ employee.age }}</td>
                    <td>{{ employee.address }}</td>
                    <td>
                        <button @click="editEmployee(employee)">Редактировать</button>
                        <button @click="deleteEmployee(employee.id)">Удалить</button>
                    </td>
                </tr>
                <!--Создаем строку которая будет отрисована лишь тогда, когда список сотрудников пуст-->
                <tr v-if="employees.length === 0">
                    <td colspan="6" class="empty">Сотрудников пока нет</td>
                </tr>
            </tbody>
        </table>
        <!-- при клике открываем модальное окно -->
        <button @click="createEmployee">Добавить сотрудника</button>
    </div>
</template>

<style scoped>
.employees-table {
    max-width: 800px;
    margin: 20px auto;
}

table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 10px;
}

th {
    background: #f2f2f2;
}

th,
td {
    border: 1px solid black;
    padding: 8px;
    text-align: left;
}

tr:nth-child(even) {
    background: #fafafa;
}

.empty {
    text-align: center;
    font-style: italic;
    color: #666;
}

button {
    padding: 5px 10px;
    margin-right: 5px;
    cursor: pointer;
    border: 1px solid gray;
    background: #f9f9f9;
    font-weight: bold;
}

button:hover {
    background: #eee;
}
</style>
