const dead = document.getElementById('dead');
const lost = document.getElementById('lost');

// 1. Используем цикл для регистрации обработчиков
for (let i = 1; i <= 9; i++) {
    const hole = document.getElementById(`hole${i}`);

    hole.onclick = () => {
        // 2. Проверяем наличие класса и увеличиваем счетчик
        if (hole.classList.contains('hole_has-mole')) {
            dead.textContent = parseInt(dead.textContent) + 1;
        } else {
            lost.textContent = parseInt(lost.textContent) + 1;
        }

        // 3. Проверка условий победы/проигрыша и обнуление
        checkStatus();
    };
}

function checkStatus() {
    if (parseInt(dead.textContent) === 10) {
        alert('Победа!');
        resetStats();
    } else if (parseInt(lost.textContent) === 5) {
        alert('Вы проиграли!');
        resetStats();
    }
}

function resetStats() {
    dead.textContent = 0;
    lost.textContent = 0;
}