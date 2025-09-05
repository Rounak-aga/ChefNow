// Demo chef data
const chefData = [
    {
        id: 1,
        name: "Chef Aman Sharma",
        specialty: "Indian, Vegetarian",
        experience: 10,
        rating: 4.9,
        location: "Mumbai",
        description:
            "Expert in North and South Indian home-style meals, weekly healthy prep, and special event menus.",
    },
    {
        id: 2,
        name: "Chef Priya Iyer",
        specialty: "Continental, Vegan",
        experience: 7,
        rating: 4.7,
        location: "Delhi",
        description:
            "Home cook known for creative vegan and continental dishes. Food safety and nutrition certified.",
    },
    {
        id: 3,
        name: "Chef Aarav Roy",
        specialty: "Bengali, Chinese",
        experience: 6,
        rating: 4.8,
        location: "Kolkata",
        description:
            "Delivers Bengali delicacies, Indo-Chinese and special sweets for all occasions.",
    },
    {
        id: 4,
        name: "Chef Kavya Singh",
        specialty: "Mediterranean, Gluten-Free",
        experience: 8,
        rating: 4.6,
        location: "Bangalore",
        description:
            "Specializes in wholesome Mediterranean cuisine with gluten-free options.",
    },
    {
        id: 5,
        name: "Chef Rohan Mehta",
        specialty: "Mexican, Spicy",
        experience: 9,
        rating: 4.7,
        location: "Hyderabad",
        description:
            "Passionate about authentic Mexican flavors with customizable spice levels.",
    },
    {
        id: 6,
        name: "Chef Anjali Desai",
        specialty: "Desserts, Baking",
        experience: 5,
        rating: 4.9,
        location: "Pune",
        description:
            "Expert in crafting gourmet desserts and custom cakes for events.",
    }
];

// Toggle mobile nav menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true' || false;
    hamburger.setAttribute('aria-expanded', !expanded);
    navMenu.classList.toggle('active');
});


// Booking storage
let bookings = [];

// NAVIGATION
document.getElementById("nav-home").addEventListener("click", (e) => {
    e.preventDefault();
    showHome();
});
document.getElementById("nav-chefs").addEventListener("click", (e) => {
    e.preventDefault();
    showChefList();
});
document.getElementById("nav-about").addEventListener("click", (e) => {
    e.preventDefault();
    showAbout();
});
document.getElementById("nav-bookings").addEventListener("click", (e) => {
    e.preventDefault();
    showBookings();
});

// MODAL functions
function openModal(html) {
    const modal = document.getElementById('profile-modal');
    document.getElementById('modal-content').innerHTML = html;
    modal.classList.add('active');

    // Hide the header when modal opens
    const header = document.querySelector('header');
    if (header) {
        header.style.display = 'none';
    }

    modal.querySelector('.close-btn').onclick = () => closeModal();
}

function closeModal() {
    const modal = document.getElementById('profile-modal');
    modal.classList.remove('active');

    // Show the header when modal closes
    const header = document.querySelector('header');
    if (header) {
        header.style.display = '';
    }
}


// HOMEPAGE
function showHome() {
    document.getElementById("main-content").innerHTML = `
    <section>
      <h2>Welcome to ChefNow</h2>
      <p>
        Experience the joy of fresh, home-cooked meals without the hassle of cooking yourself. Whether you’re a busy professional, hosting a special event, or looking for tailored nutrition, ChefNow connects you with expert local chefs and skilled home cooks who come to your kitchen to create delicious, personalized dishes just for you.
      </p>
      <p>
        Discover profiles rich with experience, specialties, and reviews. Customize your meal preferences including dietary needs, allergies, and occasion details through direct chat with your chef. Enjoy seamless booking, secure payments, and ongoing support to bring restaurant-quality meals right to your home.
      </p>
      <p>
        Dive into a new culinary experience today—let ChefNow transform mealtime into a convenient, delightful adventure!
      </p>
      <button class="btn-primary" onclick="showChefList()">Find Your Chef</button>

    </section>
  `;
}


// CHEF LIST
function showChefList() {
    let html = `<section>
    <h2>Available Chefs Near You</h2>
    <div class="chef-list">`;
    chefData.forEach(chef => {
        html += `
    <div class="chef-card">
      <h3>${chef.name}</h3>
      <strong>${chef.specialty}</strong><br>
      <span>Experience: ${chef.experience} years</span><br>
      <span>Location: ${chef.location}</span><br>
      <span class="rating">★ ${chef.rating}</span>
      <button onclick="viewChefProfile(${chef.id})">View Profile</button>
    </div>
    `;
    });
    html += `</div></section>`;
    document.getElementById("main-content").innerHTML = html;
}

// CHEF PROFILE MODAL WITH BOOKING FORM
window.viewChefProfile = function (id) {
    const chef = chefData.find(c => c.id === id);
    openModal(`
    <button class="close-btn" title="Close">&times;</button>
    <h2 style="font-size:1.5rem; margin-bottom: 8px;">${chef.name}</h2>
    <p><strong>Specialty:</strong> ${chef.specialty}</p>
    <p><strong>Experience:</strong> ${chef.experience} years</p>
    <p><strong>Location:</strong> ${chef.location}</p>
    <p><strong>Rating:</strong> <span class="rating">★ ${chef.rating}</span></p>
    <p style="margin-top:12px; font-size: 1rem; line-height: 1.4;">${chef.description}</p>
    <hr style="margin: 20px 0;">
    <form class="booking-form" onsubmit="bookChef(event, ${chef.id})" style="font-size: 0.95rem;">
      <h3 style="margin-bottom:12px;">Request a Booking</h3>
      <label for="date">Date</label>
      <input type="date" id="date" required>
      <label for="details">Details/Requests</label>
      <textarea id="details" placeholder="Mention allergies, dietary needs, event, etc." required></textarea>
      <button type="submit" style="margin-top:14px; font-size: 1.1rem;">Book Now</button>
    </form>
  `);

    // After injecting HTML, optionally limit modal content max-width for extra control
    const modalContent = document.getElementById('modal-content');
    modalContent.style.maxWidth = "400px";
    modalContent.style.padding = "24px 28px";
    modalContent.style.fontSize = "1rem";
};


// BOOKING HANDLER
window.bookChef = function (event, chefId) {
    event.preventDefault();
    const date = document.getElementById("date").value;
    const details = document.getElementById("details").value;
    const chef = chefData.find(c => c.id === chefId);
    const booking = {
        chefName: chef.name,
        date: date,
        details: details,
        confirmNumber: "CN" + Math.floor(Math.random() * 100000)
    };
    bookings.push(booking);
    document.getElementById("modal-content").innerHTML = `
    
    <div class="success-msg">
      Booking successful!<br>
      <strong>${chef.name}</strong> will contact you soon.<br>
      Booking Ref: ${booking.confirmNumber}
    </div>
    <button class="close-btn" onclick="closeModal()">Close</button>
  `;
    document.querySelector("#profile-modal .close-btn").onclick = () => closeModal();
}

// BOOKINGS PAGE
function showBookings() {
    let html = `<section>
    <h2>My Bookings</h2>
    <ul class="bookings-list">`;
    if (bookings.length === 0) {
        html += `<li>No bookings yet. Find a chef and book your first amazing meal experience!</li>`;
    } else {
        bookings.forEach(b => {
            html += `<li>
        <strong>Chef:</strong> ${b.chefName} <br>
        <strong>Date:</strong> ${b.date} <br>
        <strong>Details:</strong> ${b.details} <br>
        <strong>Ref:</strong> ${b.confirmNumber}
      </li>`;
        });
    }
    html += `</ul></section>`;
    document.getElementById("main-content").innerHTML = html;
}

// ABOUT PAGE
function showAbout() {
    document.getElementById("main-content").innerHTML = `
    <section>
      <h2>About ChefNow</h2>
      <p>
        ChefNow is a platform bringing professional chefs and home cooks<br>
        directly to your kitchen for personalized in-home meal experiences.<br>
        Reliable, trusted, and fully managed for your convenience.
      </p>
      <ul>
        <li>See chef backgrounds, specialties, and ratings</li>
        <li>Book chefs for events or regular meal prep</li>
        <li>Specify diets, allergies, and preferences</li>
        <li>Manage and track your bookings</li>
      </ul>
    </section>
  `;
}

// GENERAL
window.closeModal = closeModal;

// Initial load
showHome();
