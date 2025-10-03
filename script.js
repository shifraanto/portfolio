/* ===== Menu Toggle ===== */
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  menuIcon.classList.toggle('bx-x');   
  navbar.classList.toggle('active');   
};

document.getElementById("read-more-btn").addEventListener("click", function () {
  let moreText = document.getElementById("more-text");
  if (moreText.style.display === "none") {
    moreText.style.display = "inline";
    this.textContent = "Read Less";
  } else {
    moreText.style.display = "none";
    this.textContent = "Read More";
  }
});

/* ===== Active Link on Scroll ===== */
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');

    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        document.querySelector(`header nav a[href*=${id}]`).classList.add('active');
      });
    }
  });

  /* Sticky Header */
  let header = document.querySelector('header');
  header.classList.toggle('sticky', window.scrollY > 100);

  /* Close menu on scroll */
  menuIcon.classList.remove('bx-x');
  navbar.classList.remove('active');
};

/* ===== Scroll Reveal Animations ===== */
ScrollReveal({
  reset: true,
  distance: "20px",     
  duration: 1200,
  delay: 200,
  opacity: 0,
  scale: 1,             
  easing: "ease-in-out"
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .services-container, .portfolio-grid, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });


// Sections slide in softly
ScrollReveal().reveal("section", { origin: "bottom", interval: 200 });

// Headings pop in
ScrollReveal().reveal("section h2, section h3, .heading", { origin: "top", distance: "20px" });

// Images fade + slide slightly
ScrollReveal().reveal("img", { origin: "left", distance: "30px" });

// Paragraphs & text blocks
ScrollReveal().reveal("section p, .about-content, .service-box, .portfolio-grid, form", { origin: "right", distance: "30px" });


//* ===== Typing Animation (Infinite Loop for Home Heading) ===== */
function typeEffect(element, text, speed = 100, callback) {
  let i = 0;
  function typing() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    } else if (callback) {
      setTimeout(callback, 1000); 
    }
  }
  typing();
}

function eraseEffect(element, speed = 50, callback) {
  let text = element.innerHTML;
  let i = text.length;
  function erasing() {
    if (i > 0) {
      element.innerHTML = text.substring(0, i - 1);
      i--;
      setTimeout(erasing, speed);
    } else if (callback) {
      callback();
    }
  }
  erasing();
}

window.onload = () => {
  const homeHeading = document.querySelector(".home-content h3 span");

  function loopAnimation() {
    homeHeading.innerHTML = "";

    typeEffect(homeHeading, "front end developer", 120, () => {
      eraseEffect(homeHeading, 30, () => {
        loopAnimation(); 
      });
    });
  }

  loopAnimation();
};

document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const statusMessage = document.getElementById("status-message");

  emailjs.sendForm("service_zwt22kt", "template_65vha6n", this, "gOMN8oFXXDYvgnUm9")
    .then(() => {
      statusMessage.style.color = "lightgreen";
      statusMessage.innerHTML = "✅ Message sent successfully!";

      this.reset(); 

      // Hide the message after 5 seconds
      setTimeout(() => {
        statusMessage.innerHTML = "";
      }, 5000);
    })
    .catch((err) => {
      console.error("FAILED...", err);
      statusMessage.style.color = "red";
      statusMessage.innerHTML = "❌ Failed to send. Try again!";

      // Hide error after 5 seconds too
      setTimeout(() => {
        statusMessage.innerHTML = "";
      }, 5000);
    });
});

