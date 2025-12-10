document.querySelectorAll(".slider-container").forEach((container, i) => {
  let index = 0;
  const slider = container.querySelector(".slider");
  const slides = container.querySelectorAll(".slide").length;

  function moveSlide(step) {
      index = (index + step + slides) % slides;
      slider.style.transform = `translateX(${-index * 100}%)`;
  }

  function autoSlide() {
      moveSlide(1);
  }
});


function openFullscreen(src) {
  // إنشاء نافذة عرض (Overlay)
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = 0;
  overlay.style.left = 0;
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.94)';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.zIndex = '9999';

  // الصورة المكبرة
  const img = document.createElement('img');
  img.src = src;
  img.style.maxWidth = '95%';
  img.style.maxHeight = '95%';
  img.style.borderRadius = '0px';

  // إغلاق عند الضغط
  overlay.addEventListener('click', () => {
    document.body.removeChild(overlay);
  });

  overlay.appendChild(img);
  document.body.appendChild(overlay);
}

let span = document.querySelector(".up");

window.onscroll = function () {
  if (this.scrollY >= 1000) {
    span.classList.add("show");
  } else {
    span.classList.remove("show");
  }

};

span.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

  document.querySelectorAll('.skill').forEach(skill => {
    const percent = skill.getAttribute('data-percent');
    const circle = skill.querySelector('.progress-ring');
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;

    circle.style.strokeDashoffset = offset;
  });






document.querySelectorAll('.skill-item').forEach(skill => {
  const percent = skill.getAttribute('data-percent');
  const circle = skill.querySelector('.progress-ring');
  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = circumference;

  // حركة الأنيميشن
  setTimeout(() => {
    const offset = circumference - (percent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
  }, 200);
});







document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll('.image');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.3
  });

  elements.forEach(el => {
    observer.observe(el);
  });
});


document.querySelectorAll('.read-more-btn').forEach(button => {
  button.addEventListener('click', () => {
    const list = button.previousElementSibling;

    list.classList.toggle('collapsed');

    button.textContent = list.classList.contains('collapsed') 
      ? 'Read More' 
      : 'Read Less';
  });
});
