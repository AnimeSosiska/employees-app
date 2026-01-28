// создаем пинию
import { defineStore } from 'pinia'

// экспортируем функцию, которая определяет наш стор employees
export const useEmployeesStore = defineStore('employees', {
  // объявляем начальные значения
  state: () => ({
    employees: [], // массив сотрудников
    selectedEmployee: null, // изначально пустая переменная; будет хранить выбранного сотрудника
    isModalOpen: false, // открыто ли в данный момент модальное окно
  }),
  // геттер, которым будем получать вычисленное значение
  getters: {
    isEditMode: (state) => !!state.selectedEmployee, // возвращаем выбран ли сотрудник, переводя в булевые значения
  },
  // функции логики
  actions: {
    // открытие модалки на создание
    openCreateModal() {
      this.selectedEmployee = null // убираем выбраного сотрудника, на случай если тот выбран
      this.isModalOpen = true // сохраняем, что модальное окно теперь открыто
    },
    // открытие модалки на редактирование
    openEditModal(employee) {
      this.selectedEmployee = employee // сохраняем выбранного сотрудника
      this.isModalOpen = true // сохраняем, что модальное окно теперь открыто
    },
    // закрытие модалки
    closeModal() {
      this.isModalOpen = false // сохраняем, что модальное окно теперь закрыто
    },
    // добавляем сотрудника
    addEmployee(employee) {
      const newEmployee = { ...employee, id: Date.now() } // разворачиваем объект employee, затем перезаписываем id по текущему времени
      this.employees.push(newEmployee) // добавляем в конец массива employees новый объект с новым сотрудником
      this.closeModal() // вызываем функцию, что модальное окно закрыто
    },
    // обновляем сотрудника
    updateEmployee(employee) {
      const index = this.employees.findIndex((e) => e.id === employee.id) // создаем переменную индекса; ищем среди массива сотрудников айди, который совпадает с айди переданного сотрудника; если не найдено - вернёт -1
      if (index !== -1) {
        // проверяем что сотрудник найден
        this.employees[index] = { ...employee } // обновляем сотрудника по индексу, перезаписывая его развернув переданный объект, чтобы не образовывать ссылку
      }
      this.closeModal() // вызываем функцию, что модальное окно закрыто
    },
    // удаляем сотрудника
    removeEmployee(id) {
      this.employees = this.employees.filter((e) => e.id !== id) // отфильтровывем сотрудников -> не должно остаться сотрудников у которых есть переданный айди
    },
  },
})
