document.addEventListener('DOMContentLoaded', () => {
    // Отримуємо елементи
    const inputText = document.querySelector('#input');
    const translateBtn = document.querySelector('#translateBtn');
    const outputDiv = document.querySelector('#output');

    // Асинхронна функція перекладу
    async function translateText() {
        const text = inputText.value.trim();

        // Якщо поле порожнє — не робимо запит
        if (text === '') {
            outputDiv.textContent = '⚠️ Введіть текст для перекладу!';
            return;
        }

        // Кодуємо текст для URL
        const safeText = encodeURIComponent(text);
        const email = 'example@email.com'; // Можна замінити на свою пошту
        const url = `https://api.mymemory.translated.net/get?q=${safeText}&langpair=uk|en&de=${email}`;

        try {
            // Робимо запит до API
            const response = await fetch(url);
            const data = await response.json();

            // Перевіряємо, чи є переклад
            if (data.responseData && data.responseData.translatedText) {
                outputDiv.textContent = data.responseData.translatedText;
            } else {
                outputDiv.textContent = '❌ Помилка перекладу. Спробуйте ще.';
            }
        } catch (error) {
            outputDiv.textContent = '❌ Помилка з'єднання з сервером.';
            console.error('Помилка:', error);
        }
    }

    // Прив'язуємо функцію до кнопки
    translateBtn.addEventListener('click', translateText);
});