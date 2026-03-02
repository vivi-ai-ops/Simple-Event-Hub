// Event Hub JavaScript

//helper function, to be used later by the form submission handler
// parse user-entered price text into a number (0 for free/empty)
function parsePrice(input) {
    if (!input) return 0;
    const txt = String(input).trim().toLowerCase();
    if (txt === '' || txt === 'free') return 0;
    // strip common currency characters
    const cleaned = txt.replace(/[^0-9.\-]/g, '');
    const n = parseFloat(cleaned);
    return Number.isFinite(n) ? n : 0;
}

function formatPrice(n) {
    if (typeof n !== 'number') n = parsePrice(n);
    if (!n) return 'Free';
    // show without unnecessary decimals when integer
    if (Number.isInteger(n)) return `$${n.toString()}`;
    return `$${n.toFixed(2)}`;
}

const categories = ["Sports", "Music", "Education", "Volunteering", "Policy Discussion", "Other"];
const select = document.getElementById("event-category");

categories.forEach(cat => {
  const option = document.createElement("option");
  option.value = cat;
  option.textContent = cat;
  select.appendChild(option);
});

//function edit event cards
function populateFormForEdit(ev) {
  document.getElementById('event-name').value = ev.name || '';
  document.getElementById('event-date').value = ev.date || '';
  document.getElementById('event-location').value = ev.location || '';
  document.getElementById('event-category').value = ev.category || '';
  document.getElementById('event-price').value = ev.price ?? '';
  document.getElementById('event-description').value = ev.description || '';
  editingId = ev.id;
  document.querySelector('#add-event button[type="submit"]').textContent = 'Update Event';
  document.getElementById('event-name').focus();
// 🔥 Clear preview + image data
preview.src = "";
preview.style.display = "none";
imageData = "";

}

// Image preview and Base64 encoding
const fileInput = document.getElementById("event-image");
const preview = document.getElementById("image-preview");
let imageData = ""; // this will hold the Base64 string
document.getElementById("upload-btn").addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  const reader = new FileReader();

  reader.onload = function(e) {
    imageData = e.target.result;   // Base64 string
    preview.src = imageData;
    preview.style.display = "block";
  };

  reader.readAsDataURL(file);
});

let editingId = null; // track if we're editing an existing event

function renderEventCard(event) {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
        <div class="media"><img class="event-image" src="${event.image}" alt="Event image"></div>
        <div class="content">
           
            <button class="heart" aria-label="favorite">${event.favorited ? '♥' : '♡'}</button>
            <h3 class="card-title">${event.name}</h3>
            <p class="description">${event.description || ''}</p>
            <div class="meta">
                <span>📅 ${event.date}</span>
                <span>📍 ${event.location || ''}</span>
            </div>
            <div class="price">${formatPrice(event.price)}</div>
            <div class="card-actions"><button class="edit">Edit</button>
            <button class="delete">Delete</button></div>
        </div>
    `;

    document.getElementById('event-list').prepend(card);

    // attach favorite toggle to the heart button and persist state
    const heart = card.querySelector('.heart');
    if (heart) {
        // reflect initial state visually
        if (event.favorited) heart.classList.add('favorited');
        heart.addEventListener('click', () => {
            const isFav = heart.classList.toggle('favorited');
            heart.textContent = isFav ? '♥' : '♡';
            updateEventFavorited(event.id, isFav);
        });
    }

card.querySelector(".delete").addEventListener('click', () => {
    card.remove();
const events = JSON.parse(localStorage.getItem('events')) || [];
localStorage.setItem('events', JSON.stringify(events.filter(e => e.id !== event.id)));
});
card.querySelector('.edit')?.addEventListener('click', () => populateFormForEdit(event));

    return card;
}





// Function to handle form submission
document.getElementById('add-event').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission
//Building event object from form inputs
    const ev = {
        id: editingId ?? Date.now(),
        name: document.getElementById('event-name').value.trim(),
        date: document.getElementById('event-date').value,
        category: document.getElementById('event-category')?.value || 'Other',
        location: document.getElementById('event-location')?.value.trim() || '',
        price: Number(document.getElementById('event-price')?.value) || 0,
       description: document.getElementById('event-description')?.value.trim() || '',
        image: imageData,   // <-- Base64 image stored here
    };
    // Hand off to renderer
    renderEventCard(ev);
    // Persist
    saveEvent(ev);
// Reset form and edit mode
    editingId = null;
    document.getElementById('add-event').reset();
    document.querySelector('#add-event button[type="submit"]').textContent = 'Add Event';

// 🔥 Clear preview + image data
    preview.src = "";
    preview.style.display = "none";
    imageData = "";


});

//Save event to local storage
function saveEvent(event) {
    const events = JSON.parse(localStorage.getItem('events')) || [];
    const idx = events.findIndex(e => e.id === event.id);
    if (idx !== -1) events[idx] = event; else events.push(event);
    localStorage.setItem('events', JSON.stringify(events));
}

// Update only the favorited flag for an existing event
function updateEventFavorited(id, favorited) {
    const events = JSON.parse(localStorage.getItem('events')) || [];
    const idx = events.findIndex(e => e.id === id);
    if (idx !== -1) {
        events[idx].favorited = favorited;
        localStorage.setItem('events', JSON.stringify(events));
    }
}
// Load events from local storage on page load
function loadEvents() {
  const events = JSON.parse(localStorage.getItem('events')) || [];
  events.forEach(ev => renderEventCard(ev));
}

function addDemoEvents() {
  const existing = JSON.parse(localStorage.getItem('events')) || [];
  if (existing.length > 0) return; // don't overwrite real data

  const demo = [
    {
      id: Date.now() + 1,
      name: "Community Cleanup",
      date: "2026-03-10",
      location: "Manchester",
      category: "Volunteering",
      price: 0,
      description: "Join us to clean up the local park!",
      image: "https://images.pexels.com/photos/7656985/pexels-photo-7656985.jpeg", // or a Base64 placeholder
      favorited: false
    },
    {
      id: Date.now() + 2,
      name: "Soccer Tournament",
      date: "2026-04-02",
      location: "Hartford",
      category: "Sports",
      price: 10,
      description: "Friendly tournament for all ages.",
      image: "https://images.pexels.com/photos/3886242/pexels-photo-3886242.jpeg",
      favorited: false
    },
    {
      id: Date.now() + 3,
      name: "Blacksmith Workshop",
      date: "2026-03-22",
      location: "Manchester",
      category: "Education",
      price: 5,
      description: "Learn blacksmithing techniques with local artisans.",
      image: "https://images.pexels.com/photos/5846089/pexels-photo-5846089.jpeg",
      favorited: false
    }
  ];

  localStorage.setItem('events', JSON.stringify(demo));
}

addDemoEvents(); 
// Load saved events when page opens
loadEvents();