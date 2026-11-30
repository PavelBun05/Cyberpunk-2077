const swaper = document.getElementById('swaper');
fetch('img/slides/list.json')
.then(function(response){
    if(!response.ok) throw new Error('Не удалось загрузить список с слайдами');
    return response.json();
})
.then(function(slides){
    slides.forEach(function(filename,index){
        const img = document.createElement('img');
        img.className = 'swaper__slide';
        img.src = 'img/slides/' + filename;
        img.alt = 'Слайд';
        img.loading = 'lazy';
        if (index===0) img.classList.add('active')
        swaper.appendChild(img);
    });
    startAutoSlide();

})
.catch(function(err){
    console.error(err);
})

const SLIDE_DURATION = 4000;

function startAutoSlide(){
    const allSlides = document.querySelectorAll('.swaper__slide');

    if (allSlides.length <= 1) return;

    let currentIndex = 0;

    setInterval(function(){
        allSlides[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % allSlides.length;
        allSlides[currentIndex].classList.add('active');

    },SLIDE_DURATION);
}