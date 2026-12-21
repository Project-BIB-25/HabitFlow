const UIManager = {
    elements: {
        modal: document.getElementById('habit-modal'),
        form: document.getElementById('habit-form'),
        nameInput: document.getElementById('habit-name'),
        descInput: document.getElementById('habit-desc'),
        errorMsg: document.getElementById('name-error'),
        container: document.getElementById('habits-container'),
        openBtn: document.getElementById('open-modal-btn'),
        closeBtn: document.getElementById('close-modal-btn')
    },

    // Открытие модалки
    openModal: () => {
        UIManager.elements.modal.classList.remove('hidden');
        UIManager.elements.form.reset();
        UIManager.elements.errorMsg.classList.add('hidden');
        UIManager.elements.nameInput.focus();
    },

    // Закрытие модалки
    closeModal: () => {
        UIManager.elements.modal.classList.add('hidden');
    },

    // Показать ошибку валидации
    showError: () => {
        UIManager.elements.errorMsg.classList.remove('hidden');
    },
// Отрисовка одной карточки (FR-05, FR-09)
    renderHabitCard: (habit) => {
        const card = document.createElement('div');
        card.className = 'habit-card';

        // 1. Создаем заголовок
        const title = document.createElement('h3');
        title.textContent = habit.name; // Защита от XSS

        // 2. Создаем описание
        const desc = document.createElement('p');
        desc.textContent = habit.description || 'Без описания'; // Защита от XSS

        // 3. Создаем дату
        const date = document.createElement('small');
        date.textContent = `Создано: ${new Date(habit.createdAt).toLocaleDateString()}`; // Защита от XSS

        // 4. Собираем все вместе
        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(date);

        // 5. Добавляем на страницу
        UIManager.elements.container.appendChild(card);
    },


    // Отрисовка всего списка при загрузке
    renderAll: (habits) => {
        UIManager.elements.container.innerHTML = ''; // Очищаем перед рендером
        if (habits.length === 0) {
            UIManager.elements.container.innerHTML = '<p class="empty-state">У вас пока нет привычек. Добавьте первую!</p>';
            return;
        }
        habits.forEach(habit => UIManager.renderHabitCard(habit));
    }
};