// ===== ЛР4. Варіант 89 =====
// n = 89 → (n mod 10) + 1 = 10 → беремо 10-й і 11-й елементи сторінки

document.addEventListener('DOMContentLoaded', () => {

    const n = 89;
    const allElements = document.body.querySelectorAll('*');

    const indexFirst = n % 10;       // 89 % 10 = 9 → 10-й елемент (по-людськи)
    const indexSecond = indexFirst + 1; // 11-й елемент

    const firstElement = allElements[indexFirst];
    const secondElement = allElements[indexSecond];

    // --- Перший елемент: getElementById ---
    if (firstElement) {
        firstElement.id = 'elementById';
        firstElement.classList.add('clickable-target');

        // Додаємо позначку ★
        const mark1 = document.createElement('span');
        mark1.className = 'marker';
        mark1.textContent = '★ (getElementById)';
        firstElement.appendChild(mark1);

        firstElement.addEventListener('click', () => {
            const el = document.getElementById('elementById');
            el.classList.toggle('highlight-by-id');
        });
    }

    // --- Другий елемент: querySelector ---
    if (secondElement) {
        secondElement.id = 'elementBySelector';
        secondElement.classList.add('clickable-target');

        // Додаємо позначку ★
        const mark2 = document.createElement('span');
        mark2.className = 'marker';
        mark2.textContent = '★ (querySelector)';
        secondElement.appendChild(mark2);

        secondElement.addEventListener('click', () => {
            const el = document.querySelector('#elementBySelector');
            el.classList.toggle('highlight-by-selector');
        });
    }

    // ===== Завдання 2. Робота із зображенням =====

    const imageBlock = document.getElementById('image-block');
    const addBtn     = document.getElementById('btn-add');
    const biggerBtn  = document.getElementById('btn-bigger');
    const smallerBtn = document.getElementById('btn-smaller');
    const deleteBtn  = document.getElementById('btn-delete');

    let currentWidth = 500; // початкова ширина, як у HTML

    function updateImageWidths() {
        const images = imageBlock.querySelectorAll('.city-image');
        images.forEach(img => {
            img.width = currentWidth;
        });
    }

    // Додати нове зображення
    addBtn.addEventListener('click', () => {
        const original = imageBlock.querySelector('.city-image');
        if (!original) return;

        const link = original.closest('a');
        const nodeToClone = link ? link : original;

        const clone = nodeToClone.cloneNode(true);
        // Знімаємо можливі id у клонів
        clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));

        imageBlock.appendChild(clone);
        updateImageWidths();
    });

    // Збільшити всі зображення
    biggerBtn.addEventListener('click', () => {
        currentWidth += 50;
        updateImageWidths();
    });

    // Зменшити всі зображення
    smallerBtn.addEventListener('click', () => {
        currentWidth = Math.max(100, currentWidth - 50);
        updateImageWidths();
    });

    // Видалити останнє зображення
    deleteBtn.addEventListener('click', () => {
        const images = imageBlock.querySelectorAll('.city-image');
        if (images.length === 0) return;

        const lastImg = images[images.length - 1];
        const link = lastImg.closest('a');
        const nodeToRemove = link ? link : lastImg;

        nodeToRemove.remove();
    });
});
