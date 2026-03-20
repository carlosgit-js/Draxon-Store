const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');

function handleClick() {
    hamburger.classList.toggle('active')
    menu.classList.toggle('active')
}

hamburger.addEventListener('click', handleClick)