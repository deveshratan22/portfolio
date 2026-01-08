const sections = document.querySelectorAll('.fade-section');

const revealSection = () => {
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 100;

    if (sectionTop < triggerPoint) {
      section.classList.add('show');
    }
  });
};

window.addEventListener('scroll', revealSection);
revealSection(); 


/* ------------------ toggle code ------------------*/
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;
const overlay = document.getElementById('theme-overlay');
const icon = toggleBtn.querySelector('.icon');

// Load saved theme
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
  body.classList.remove('light');
  icon.textContent = '🌞';
} else {
  body.classList.add('light');
  icon.textContent = '🌙';
}



// Toggle with animation
toggleBtn.addEventListener('click', () => {
    overlay.classList.add('active');
    setTimeout(() => {
        body.classList.toggle('light');
    if (body.classList.contains('light')) {
    localStorage.setItem('theme', 'light');
    icon.textContent = '🌙';
    } else {
    localStorage.setItem('theme', 'dark');
    icon.textContent = '🌞';
    }

    }, 200);

    setTimeout(() =>{
            overlay.classList.remove('active');
    }, 450);

});

/*------------ Hamburger toggle ----------------------*/
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const navItems = navLinks.querySelectorAll('a');

if (hamburger && navLinks) {

  // Toggle menu
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
  });

  // Close menu on link click
  navItems.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });
}


const viewBtns = document.querySelectorAll('.view-cert');
const modal = document.getElementById('cert-modal');
const modalImg = document.getElementById('cert-img');
const closeModal = document.querySelector('.close-modal');

viewBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    modalImg.src = btn.dataset.img;
    modal.classList.add('active');
  });
});

closeModal.addEventListener('click', () => {
  modal.classList.remove('active');
});

// Close on outside click
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('active');
  }
});



// ===============================
// EMAIL VALIDATION 
// ===============================

function isValidEmail(email) {
  const emailRegex =
    /^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}

const blockedDomains = [
  "tempmail",
  "mailinator",
  "10minutemail",
  "guerrillamail"
];

// ===============================
// EMAILJS INIT
// ===============================

(function () {
  emailjs.init("ugP-uk22Js8Qgkcxg"); //public key
})();

// ===============================
// CONTACT FORM HANDLER
// ===============================

const contactForm = document.getElementById("contact-form");
const statusMsg = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const emailInput = document.getElementById("email");
    const email = emailInput.value.trim();

    // Email format check
    if (!isValidEmail(email)) {
      statusMsg.textContent = "Hmm… that email doesn’t look quite right 🤔";
      statusMsg.style.color = "red";
      return;
    }

    // Disposable email check
    if (blockedDomains.some(domain => email.includes(domain))) {
      statusMsg.textContent = "Looks like a temporary email. Please use a real one so I can reply 🙂";
      statusMsg.style.color = "red";
      return;
    }

    // Send email
    statusMsg.textContent = "Sending your message… hang tight 🚀";
    statusMsg.style.color = "var(--text-muted)";

    emailjs.sendForm(
      "service_d0x2l5t",
      "template_gn0g8we",
      this
    ).then(
      () => {
        statusMsg.textContent = "Message sent! I’ll get back to you soon ✨";
        statusMsg.style.color = "green";
        contactForm.reset();
      },
      () => {
        statusMsg.textContent =
          "Oops! Something went wrong. Please try again in a moment.";
        statusMsg.style.color = "red";
      }
    );
  });
}







