let items = document.querySelectorAll('.section-body-item')

items.forEach((element) => {
    element.addEventListener('click', (e) => {
        e.currentTarget.classList.toggle('opened');
    })
})



