// Welcome message when the website loads
window.addEventListener("load", () => {
    console.log("Welcome to Kenya Novel Bookshop");
});

// Smooth scrolling for navigation links
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        const sectionId = link.getAttribute("href");
        const section = document.querySelector(sectionId);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Click-to-call interaction for phone number
const phone = "0701026695";
document.querySelectorAll(".contact p").forEach(text => {
    if (text.textContent.includes(phone)) {
        text.style.cursor = "pointer";
        text.title = "Click to call";

        text.addEventListener("click", () => {
            alert("Call or WhatsApp us on " + phone);
            window.location.href = "tel:" + phone;
        });
    }
});

// Book click interaction
document.querySelectorAll(".board").forEach(book => {
    book.addEventListener("click", () => {
        alert("Interested in this book? Call 0701026695 to order 📚");
    });
});
