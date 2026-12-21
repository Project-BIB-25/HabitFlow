const HabitModel = {
    // Генерация уникального ID (BR-01)
    generateId: () => {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    // Валидация названия (BR-02)
    validateName: (name) => {
        // Проверка, что строка не пустая и не состоит только из пробелов
        return name && name.trim().length > 0;
    },

    // Создание объекта привычки (BR-03)
    create: (name, description) => {
        const trimmedName = name.trim();
        return {
            id: HabitModel.generateId(),
            name: trimmedName,
            description: description.trim(),
            createdAt: new Date().toISOString(), // Фиксация даты создания
            completedDates: [] // Массив для отметок выполнения в будущем
        };
    }
};
