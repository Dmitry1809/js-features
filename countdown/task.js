const countDown = function() {
    const timer = document.getElementById('timer');
    timer.textContent--; 

    if (parseInt(timer.textContent) <= 0) { // Приводим к числу для надежности
        alert('Вы победили в конкурсе!');
        clearInterval(intervalId); // Остановка интервала
    }
};

// Сохраняем ID интервала, чтобы его можно было остановить
const intervalId = setInterval(countDown, 1000);