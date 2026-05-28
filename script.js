const form = document.getElementById('studentForm');
const cardsContainer = document.getElementById('cardsContainer');
const countBadge = document.getElementById('countBadge');

function updateCount() {
  countBadge.textContent = cardsContainer.children.length;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const studentName = document.getElementById('studentName').value.trim();
  const specialty = document.getElementById('specialty').value;

  if (!studentName || !specialty) return;

  const card = document.createElement('article');
  card.className = 'card';

  const cardMarkup = `
    <div class="card-header">
      <span class="card-label">${specialty}</span>
    </div>
    <p class="student-name">${studentName}</p>
    <p class="card-meta">Tecnicatura: ${specialty}</p>
    <p class="card-meta">Credencial generada correctamente.</p>
    <button type="button" class="delete-btn">Eliminar</button>
  `;

  card.innerHTML = cardMarkup;

  const deleteButton = card.querySelector('.delete-btn');
  deleteButton.addEventListener('click', () => {
    card.remove();
    updateCount();
  });

  cardsContainer.appendChild(card);
  updateCount();
  form.reset();
});
