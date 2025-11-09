document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', function() {
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 500); // Give a small delay for content to render
        });
    }

    // Parse URL for guest name and display personalized message
    const urlParams = new URLSearchParams(window.location.search);
    const guestName = urlParams.get('name');
    const guestMessageElement = document.getElementById('guest-message');
    const defaultMessage = "You are cordially invited to celebrate the union of Anchal & Sahil and Vikas & Shanu!";

    if (guestMessageElement) {
        if (guestName) {
            guestMessageElement.innerHTML = `Dear ${decodeURIComponent(guestName)},<br>${defaultMessage}`;
        } else {
            guestMessageElement.innerHTML = defaultMessage;
        }
    }

    // Countdown Timer
    const countdownDate = new Date('Nov 26, 2025 11:00:00').getTime();

    const updateCountdown = setInterval(function() {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const countdownElement = document.getElementById('countdown');
        if (countdownElement) {
            countdownElement.innerHTML = `
                <div>${days}<span>Days</span></div>
                <div>${hours}<span>Hours</span></div>
                <div>${minutes}<span>Minutes</span></div>
                <div>${seconds}<span>Seconds</span></div>
            `;

            if (distance < 0) {
                clearInterval(updateCountdown);
                countdownElement.innerHTML = "WE ARE MARRIED!";
            }
        }
    }, 1000);

    // Scroll-triggered Animations
    const contentSections = document.querySelectorAll('.content-section');

    const appearOptions = {
        threshold: 0.15, // Trigger when 15% of the item is visible
        rootMargin: "0px 0px -80px 0px" // Adjust when item enters viewport
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add('is-visible');
            appearOnScroll.unobserve(entry.target);
        });
    }, appearOptions);

    contentSections.forEach(section => {
        appearOnScroll.observe(section);
    });
});
