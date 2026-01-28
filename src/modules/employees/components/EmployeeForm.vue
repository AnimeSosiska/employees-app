<script setup>
import { reactive, watch } from 'vue'
import { useEmployeesStore } from '../stores/employees.store'
import { storeToRefs } from 'pinia'

const store = useEmployeesStore() // образаемся к нашему хранилищу пинии

// будем временно хранить данные формы и делаем их реактивными, чтобы vue следил за изменениями
const form = reactive({
    id: null,
    firstName: '',
    lastName: '',
    experience: 0,
    age: 0,
    address: ''
})

const { selectedEmployee, isModalOpen, isEditMode } = storeToRefs(store) // переводим свойства пинии в ref'ы, чтобы vue мог следить за изменениями

// следим за изменениями данных, чтобы их синхронизировать
watch(selectedEmployee, (val) => {
    if (val) {
        form.id = val.id
        form.firstName = val.firstName
        form.lastName = val.lastName
        form.experience = val.experience
        form.age = val.age
        form.address = val.address
    } else {
        form.id = null
        form.firstName = ''
        form.lastName = ''
        form.experience = 0
        form.age = 0
        form.address = ''
    }
}, { immediate: true }) // сразу запускаем первую проверку, чтобы перезаписать данные при необходимости

// функция сохранения данных формы
const saveEmployee = () => {
    // проверяем в каком режиме мы находимся
    if (isEditMode.value) {
        store.updateEmployee({ ...form }) // обновляем данные сотрудника, разворачивая объект, чтобы не создавать ссылку
    } else {
        store.addEmployee({ ...form }) // создаем нового сотрудника, разворачивая объект, чтобы не создавать ссылку
    }
}

// функция для закрытия модалки
const close = () => {
    store.closeModal() // обращаемся к пинии чтобы закрыть модальное окно
}
</script>

<template>
    <div v-if="isModalOpen" class="modal-overlay">
        <div class="modal">
            <h3>{{ isEditMode ? 'Редактировать сотрудника' : 'Добавить сотрудника' }}</h3>
            <form @submit.prevent="saveEmployee">
                <div class="form-group">
                    <label for="firstName">Имя</label>
                    <input id="firstName" v-model="form.firstName" required>
                </div>
                <div class="form-group">
                    <label for="lastName">Фамилия</label>
                    <input id="lastName" v-model="form.lastName" required>
                </div>
                <div class="form-group">
                    <label for="age">Возраст</label>
                    <input id="age" v-model="form.age" required>
                </div>
                <div class="form-group">
                    <label for="experience">Стаж</label>
                    <input id="experience" v-model="form.experience" required>
                </div>
                <div class="form-group">
                    <label for="address">Адрес</label>
                    <input id="address" v-model="form.address" required>
                </div>
                <div class="buttons">
                    <button type="submit">{{ isEditMode ? 'Сохранить' : 'Добавить' }}</button>
                    <button type="button" @click="close">Закрыть</button>
                </div>
            </form>
        </div>
    </div>
</template>

<style scoped>
.modal-overlay {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.4);
    display: flex;
    justify-content: center;
    align-items: center;
}

.modal {
    background-color: whitesmoke;
    padding: 20px;
    width: 350px;
    border-radius: 6px;
    box-shadow: 0 0 10px #0003;
}

.form-group {
    margin-bottom: 10px;
}

label {
    display: block;
    margin-bottom: 4px;
    font-weight: bold;
}

input {
    width: 100%;
    padding: 5px 8px;
    box-sizing: border-box;
}

.buttons {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
}

button {
    padding: 5px 10px;
    cursor: pointer;
    border: 1px solid gray;
    background: whitesmoke;
    font-weight: bold;
}

button:hover {
    background: #eee;
}
</style>