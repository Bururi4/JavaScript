let items = document.querySelectorAll('.answers-wrapper');

items.forEach((element) => {
    element.addEventListener('click', (e) => {
        e.currentTarget.classList.toggle('opened');
    })
})
