const btn = document.querySelector('.btn-log');
const menu = document.querySelector('.container-input');
const fechar = document.querySelector('.btn-fechar');


fechar.addEventListener('click', () => {
    menu.classList.add('hidden');
});

btn.addEventListener('click', () => {
    menu.classList.remove('hidden');
});
