const STORAGE_KEY = 'habitflow_data';

const StorageManager = {
    // Сохранение (NFR-02, NFR-03)
    save: (habits) => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
        } catch (e) {
            console.error('Ошибка сохранения в localStorage:', e);
        }
    },

    // Загрузка с валидацией (NFR-03, NFR-04)
    load: () => {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            if (!data) return []; // Если пусто — пустой массив

            const parsed = JSON.parse(data);
            // Валидация структуры: это должен быть массив
            if (!Array.isArray(parsed)) {
                console.warn('Некорректная структура данных. Сброс...');
                return [];
            }
            return parsed;
        } catch (e) {
            console.error('Ошибка чтения данных. Восстановление начального состояния:', e);
            return []; // Предотвращаем сбой
        }
    }
};
