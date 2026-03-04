document.addEventListener("DOMContentLoaded", function(){

    const stars = document.querySelectorAll('.star-rating span');
    let selectedRating = 0;

    stars.forEach((star, index) => {
        star.addEventListener('click', function(){
            selectedRating = index + 1;

            stars.forEach(s => s.classList.remove('active'));

            for(let i = 0; i < selectedRating; i++){
                stars[i].classList.add('active');
            }
        });
    });

});