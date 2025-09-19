let buttonOpen = document.querySelector('.header-button');
let buttonClose = document.querySelector('.navigation__close');
let navigation = document.querySelector('.navigation');

buttonOpen.addEventListener('click', () => {
    navigation.classList.add('navigation--open');
})

buttonClose.addEventListener('click', () => {
    navigation.classList.remove('navigation--open');
})