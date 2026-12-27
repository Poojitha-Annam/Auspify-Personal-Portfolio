
// Select the contact form
const contactForm = document.getElementById("contactForm");

// Select the message paragraph
const message = document.getElementById("message");

// Handle form submission
if (contactForm && message) {
    contactForm.addEventListener("submit", function(event) {

        // Prevent page refresh
        event.preventDefault();

        // Display success message
        message.textContent = "Thank you! Your message has been submitted successfully.";

        // Change message color
        message.style.color = "green";

        // Clear form fields
        contactForm.reset();

    });
}

// Select all sections
const sections = document.querySelectorAll("section");

// Add reveal animation to sections
sections.forEach(function(section) {
    section.classList.add("reveal");
});

// Observe sections while scrolling
const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }

    });

}, {
    threshold: 0.15
});

// Start observing each section
sections.forEach(function(section) {
    observer.observe(section);
});
