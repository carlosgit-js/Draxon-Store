const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
const links = document.querySelectorAll('.menu a');

//Menu hamburguer
function handleClick() {
    hamburger.classList.toggle('active')
    menu.classList.toggle('active')
}

hamburger.addEventListener('click', handleClick);

links.forEach(links => {
    links.addEventListener('click', () => {
        hamburger.classList.remove('active')
        menu.classList.remove('active')
        if (links.getAttribute('href') == '#lar') {
            document.querySelector('.hero').style.height = '100vh';
        }
    });
});