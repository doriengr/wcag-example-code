let disclosures = document.querySelectorAll('.disclosure');

disclosures.forEach(disclosure => {
    const button = disclosure.querySelector('.disclosure__button');

    if (button) {
        button.addEventListener('click', () => {
            disclosure.classList.toggle('disclosure--open');
        })
    }
})