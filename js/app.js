document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section');
  const navList = document.getElementById('navbar__list');

  // بناء القائمة
  sections.forEach(section => {
    const sectionID = section.id;
    const sectionName = section.dataset.nav;

    const listItem = document.createElement('li');
    const link = document.createElement('a');
    link.className = 'menu__link';
    link.href = `#${sectionID}`;
    link.textContent = sectionName;

    listItem.appendChild(link);
    navList.appendChild(listItem);
  });

  // التمرير السلس عند الضغط
  navList.addEventListener('click', function (e) {
    if (e.target.classList.contains('menu__link')) {
      e.preventDefault();
      const targetId = e.target.getAttribute('href').slice(1);
      const targetSection = document.getElementById(targetId);
      targetSection.scrollIntoView({ behavior: 'smooth' });

      // تمييز الرابط النشط
      document.querySelectorAll('.menu__link').forEach(link => link.classList.remove('active'));
      e.target.classList.add('active');
    }
  });

  // تفعيل القسم النشط عند التمرير
  window.addEventListener('scroll', () => {
    let currentSection = null;

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 200 && rect.bottom >= 200) {
        currentSection = section;
      }
    });

    if (currentSection) {
      sections.forEach(section => section.classList.remove('your-active-class'));
      currentSection.classList.add('your-active-class');

      const currentLink = document.querySelector(menu__link[href="#${currentSection.id}"]);
      if (currentLink) {
        document.querySelectorAll('.menu__link').forEach(link => link.classList.remove('active'));
        currentLink.classList.add('active');
      }
    }
  });

  // زر العودة لأعلى
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.style.display = 'block';
    } else {
      backToTop.style.display = 'none';
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

document.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("#navbar__list li a");

  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

const menuToggle = document.getElementById("menuToggle");
const navList = document.getElementById("navbar__list");

menuToggle.addEventListener("click", () => {
  navList.classList.toggle("active");
});

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById("menuToggle");
  const navList = document.getElementById("navbar__list");

  menuToggle.addEventListener("click", () => {
    navList.classList.toggle("nav__list--visible");
  });
});
