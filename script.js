const btn = document.querySelector('.btn-log');
const menu = document.querySelector('.container-input');
const fechar = document.querySelector('.btn-fechar');

btn.addEventListener('click', () => {
    menu.classList.remove('active');
});

fechar.addEventListener('click', () => {
    menu.classList.add('active');
});