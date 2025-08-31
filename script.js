// Carousel functionality
let currentIndex = { documents:0, photos:0, audio:0 };

function nextSlide(type){
  const track = document.getElementById(type+'-track');
  const items = track.children.length; // Works for img or video
  currentIndex[type] = (currentIndex[type]+1)%items;
  track.style.transform = `translateX(-${currentIndex[type]*320}px)`;
}

function prevSlide(type){
  const track = document.getElementById(type+'-track');
  const items = track.children.length;
  currentIndex[type] = (currentIndex[type]-1+items)%items;
  track.style.transform = `translateX(-${currentIndex[type]*320}px)`;
}

// Info Card Modal
function showArtifactInfo(title, desc){
  const modal = document.getElementById('infoModal');
  const img = event.target.src;
  document.getElementById('modalImg').src = img;
  document.getElementById('modalTitle').innerText = title;
  document.getElementById('modalDesc').innerText = desc;
  modal.style.display = 'flex';
}

function closeInfo(){
  document.getElementById('infoModal').style.display = 'none';
}

// Map Navigation
function goToCategory(url){
  window.location.href = url;
}
// Populate Events
document.addEventListener('DOMContentLoaded', () => {
  const eventGrid = document.getElementById('eventGrid');

  // Placeholder events (replace with dynamic data if needed)
  const events = [
    { title: "Ancient Artifacts Tour", date: "Sep 10, 2025", desc: "Guided walkthrough of rare finds." },
    { title: "History Workshop", date: "Sep 14, 2025", desc: "Interactive session for students." },
    { title: "Evening Tour", date: "Sep 20, 2025", desc: "Explore with expert curators." }
  ];

  events.forEach(event => {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.innerHTML = `
      <h4>${event.title}</h4>
      <p><strong>${event.date}</strong></p>
      <p>${event.desc}</p>
    `;
    eventGrid.appendChild(card);
  });
});
document.getElementById("ticketForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Your tickets have been booked successfully!");
  this.reset();
});
