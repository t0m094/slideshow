$(function () {

    let current = 0;
    const slides = $(".slide");
    const delay = 600000; // 10 minutes

    function nextSlide() {

        slides.eq(current).removeClass("active");

        current++;

        if (current >= slides.length) {
            current = 0;
        }

        slides.eq(current).addClass("active");

    }

    setInterval(nextSlide, delay);

});
