const btnLogin = document.querySelector('.btnLogin');
const formulario = document.querySelector('.formulario');
const btnfechar = document.querySelector('.btnfechar');


btnfechar.addEventListener('click', () => {
    formulario.classList.add('hidden');
});


btnLogin.addEventListener('click', () => {
    formulario.classList.remove('hidden');
});
