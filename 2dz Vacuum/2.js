const buttonMore = document.getElementById('more');
const kit = document.getElementById('kit');
const reviewDescription = document.getElementById('description');
const review = document.getElementById('review');
const moreText = document.getElementById('more-text');
const moreIcon = document.getElementById('more-icon');

buttonMore.addEventListener('click', function () {
    if (reviewDescription.style.overflow === 'hidden') {
        reviewDescription.style.overflow = 'visible';
        reviewDescription.style.maxHeight = '100%';
        review.style.marginBottom = '0';
        kit.style.display = 'none';
        moreText.innerText = 'Свернуть';
        moreIcon.style.rotate = '180deg';
    } else {
        reviewDescription.style.overflow = 'hidden';
        reviewDescription.style.maxHeight = '192px';
        review.style.marginBottom = '64px';
        kit.style.display = 'block';
        moreText.innerText = 'Читать полностью';
        moreIcon.style.rotate = '0deg';
    }
})