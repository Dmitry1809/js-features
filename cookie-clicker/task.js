document.addEventListener('DOMContentLoaded', function() {
    const clickerCounter = document.getElementById('clicker__counter');
    const cookieImage = document.getElementById('cookie');
    let counter = 0;

    cookieImage.onclick = () => {
        counter++;
        clickerCounter.textContent = counter;

        if (counter % 2 === 1) {
            cookieImage.width = 220;
        } else {
            cookieImage.width = 200;
        }
    };
});