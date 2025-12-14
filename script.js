/* =============================
   WELCOME POPUP
============================= */

const overlay = document.getElementById("welcomeOverlay");
const closeBtn = document.getElementById("closePopup");
const exploreBtn = document.getElementById("exploreBtn");

// Close popup smoothly
function closeWelcomePopup() {
    overlay.style.opacity = "0";

    setTimeout(() => {
        overlay.style.display = "none";
    }, 300);
}

// ❌ button click
closeBtn.addEventListener("click", closeWelcomePopup);

// Explore button click
exploreBtn.addEventListener("click", () => {
    closeWelcomePopup();
    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });
});


/* =============================
   SMOOTH NAV SCROLL
============================= */

document.querySelectorAll('nav .nav-links a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});


/* =============================
   GALLERY LIGHTBOX
============================= */

document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (!img) return;

        const lightbox = document.createElement('div');
        lightbox.style.position = 'fixed';
        lightbox.style.inset = '0';
        lightbox.style.background = 'rgba(0,0,0,0.85)';
        lightbox.style.display = 'flex';
        lightbox.style.alignItems = 'center';
        lightbox.style.justifyContent = 'center';
        lightbox.style.zIndex = '10000';

        const bigImg = document.createElement('img');
        bigImg.src = img.src;
        bigImg.style.maxWidth = '90%';
        bigImg.style.maxHeight = '90%';
        bigImg.style.borderRadius = '15px';

        lightbox.appendChild(bigImg);
        lightbox.addEventListener('click', () => document.body.removeChild(lightbox));

        document.body.appendChild(lightbox);
    });
});


/* =============================
   ADMISSION FORM (EmailJS)
============================= */

const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {
    admissionForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const serviceID = "YOUR_SERVICE_ID";
        const templateID = "YOUR_TEMPLATE_ID";

        emailjs.sendForm(serviceID, templateID, this)
            .then(() => {
                alert("Admission form sent successfully!");
                admissionForm.reset();
            })
            .catch(error => {
                alert("Failed to send form. Please try again.");
                console.error(error);
            });
    });
}
// Close welcome popup
function closeWelcome() {
    const overlay = document.getElementById("welcomeOverlay");
    if (overlay) {
        overlay.style.display = "none";
    }
}

// Close popup + scroll to home
function exploreSchool() {
    closeWelcome();

    const home = document.getElementById("home");
    if (home) {
        home.scrollIntoView({ behavior: "smooth" });
    }
}
