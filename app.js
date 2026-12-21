// Глобальное состояние приложения
let habits = [];

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    // 1. Загружаем данные из localStorage (NFR-03, NFR-04)
    habits = StorageManager.load();

    // 2. Отрисовываем их (FR-09)
    UIManager.renderAll(habits);

    // 3. Вешаем обработчики событий
    initEventListeners();
});

function initEventListeners() {
    // Открытие модалки
    UIManager.elements.openBtn.addEventListener('click', UIManager.openModal);

    // Закрытие модалки
    UIManager.elements.closeBtn.addEventListener('click', UIManager.closeModal);

    // Обработка отправки формы (FR-01, FR-02, FR-04)
    UIManager.elements.form.addEventListener('submit', (e) => {
        e.preventDefault(); // Останавливаем перезагрузку страницы

        const name = UIManager.elements.nameInput.value;
        const desc = UIManager.elements.descInput.value;

        // Валидация (BR-02)
        if (!HabitModel.validateName(name)) {
            UIManager.showError();
            return;
        }

        // Создание новой привычки
        const newHabit = HabitModel.create(name, desc);

        // Добавление в массив
        habits.push(newHabit);

        // Сохранение в localStorage (NFR-02)
        StorageManager.save(habits);

        // Добавление карточки на экран без перезагрузки (FR-09)
        // Если это первая привычка, удаляем заглушку "У вас пока нет привычек"
        if (habits.length === 1) UIManager.elements.container.innerHTML = '';
        UIManager.renderHabitCard(newHabit);

        // Сброс формы и закрытие модалки
        UIManager.elements.form.reset();
        UIManager.closeModal();
    });
}
