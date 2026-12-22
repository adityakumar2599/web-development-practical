// Button that displays a welcome message
const helloBtn = document.getElementById("helloBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

const messages = [
    "Thanks for visiting my portfolio! Have a great day.",
    "Hi there! Feel free to explore my projects below.",
    "Welcome! I'm excited to share my web development journey with you."
];

let messageIndex = 0;

if (helloBtn && welcomeMessage) {
    helloBtn.addEventListener("click", function () {
        welcomeMessage.textContent = messages[messageIndex];
        messageIndex = (messageIndex + 1) % messages.length;
    });
}

// Simple interactive contact form confirmation
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("contactName").value.trim();
        formFeedback.textContent = `Thank you, ${name}! Your message has been received (demo).`;
        contactForm.reset();
    });
}
