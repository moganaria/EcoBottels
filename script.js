
// ======================================
// ECOBOTTLE WEBSITE JAVASCRIPT
// ======================================


// 1. MOBILE NAVIGATION MENU

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');

        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.textContent = isOpen ? '×' : '☰';
    });

    // Close menu after clicking a navigation link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.textContent = '☰';
        });
    });
}


// 2. BOTTLE COLOUR SELECTION

const bottleCards = document.querySelectorAll('.bottle-card');
const featuredBottle = document.querySelector('#featured-bottle');
const featuredColour = document.querySelector('#featured-colour');

bottleCards.forEach(card => {
    card.addEventListener('click', () => {

        const selectedImage = card.dataset.image;
        const selectedColour = card.dataset.colour;

        // Change the main bottle image
        if (featuredBottle && selectedImage) {
            featuredBottle.src = selectedImage;
            featuredBottle.alt = `${selectedColour} ECOBOTTLE`;
        }

        // Change the selected colour name
        if (featuredColour && selectedColour) {
            featuredColour.textContent = selectedColour;
        }

        // Update selected card appearance
        bottleCards.forEach(item => {
            item.classList.remove('selected');
            item.setAttribute('aria-pressed', 'false');
        });

        card.classList.add('selected');
        card.setAttribute('aria-pressed', 'true');

        // Move to product showcase
        document.querySelector('#product')?.scrollIntoView({
            behavior: 'smooth'
        });
    });
});


// 3. FAQ ACCORDION

const faqItems = document.querySelectorAll('.faq-list details');

faqItems.forEach(item => {
    item.addEventListener('toggle', () => {

        if (item.open) {
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.open = false;
                }
            });
        }

    });
});


// 4. PLEDGE FORM

const pledgeForm = document.querySelector('#pledge-form');
const pledgeMessage = document.querySelector('#pledge-message');

if (pledgeForm && pledgeMessage) {

    pledgeForm.addEventListener('submit', (event) => {

        event.preventDefault();

        pledgeMessage.textContent =
            'Thank you for joining the ECOBOTTLE Refill Movement! Start making reusable choices today.';

        pledgeForm.reset();

    });

}
