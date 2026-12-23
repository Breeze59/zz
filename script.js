document.addEventListener('DOMContentLoaded', function () {
  var revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px'
      }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('show');
    });
  }

  var track = document.getElementById('spotTrack');
  var prevBtn = document.getElementById('spotPrev');
  var nextBtn = document.getElementById('spotNext');
  var dots = document.querySelectorAll('#spotDots .dot');
  var slideCount = document.querySelectorAll('#spotTrack .carousel-slide').length;
  var currentIndex = 0;
  var timer = null;

  function goToSlide(index) {
    if (!track || slideCount === 0) return;
    currentIndex = (index + slideCount) % slideCount;
    track.style.transform = 'translateX(-' + currentIndex * 100 + '%)';

    dots.forEach(function (dot, i) {
      if (i === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    timer = setInterval(function () {
      goToSlide(currentIndex + 1);
    }, 4500);
  }

  function stopAutoPlay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  if (prevBtn && nextBtn && track) {
    prevBtn.addEventListener('click', function () {
      goToSlide(currentIndex - 1);
      startAutoPlay();
    });

    nextBtn.addEventListener('click', function () {
      goToSlide(currentIndex + 1);
      startAutoPlay();
    });

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var idx = parseInt(dot.getAttribute('data-index'), 10);
        goToSlide(idx);
        startAutoPlay();
      });
    });

    var carousel = document.querySelector('.spot-carousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', stopAutoPlay);
      carousel.addEventListener('mouseleave', startAutoPlay);
    }

    startAutoPlay();
  }

  var toTop = document.getElementById('toTop');
  if (toTop) {
    window.addEventListener('scroll', function () {
      toTop.classList.toggle('show', window.scrollY > 400);
    });

    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});