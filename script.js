const roles = [
  "Full Stack Developer",
  "UI/UX Designer",
  "Backend Engineer",
  "Frontend Enthusiast",
  "Software Innovator"
];

const dynamicRole = document.querySelector(".dynamic-role");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const current = roles[roleIndex];
  const displayed = current.substring(0, charIndex);
  dynamicRole.textContent = displayed;

  if (!isDeleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeEffect, 100);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 50);
  } else {
    if (!isDeleting) {
      isDeleting = true;
      setTimeout(typeEffect, 1200); // pausa antes de borrar
    } else {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeEffect, 300);
    }
  }
}

typeEffect();
