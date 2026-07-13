const floorNav = document.getElementById('floorNav');
const floorGridUser = document.getElementById('floorGridUser');
const floorGridAdmin = document.getElementById('floorGridAdmin');
const userRoleLabel = document.getElementById('userRoleLabel');

const floorButtons = [];

function buildRooms(container) {
  if (!container) return;
  const template = document.getElementById('floorTemplate');
  container.innerHTML = '';
  container.appendChild(template.content.cloneNode(true));

  const rowSelectors = ['.room-row.upper', '.room-row.middle', '.room-row.lower'];
  const counts = [12, 11, 12];
  rowSelectors.forEach((selector, index) => {
    const row = container.querySelector(selector);
    const count = counts[index];
    row.innerHTML = Array.from({ length: count }, (_, roomIndex) => `<div title="Phòng ${index + 1}-${roomIndex + 1}"></div>`).join('');
  });
}

for (let floor = 1; floor <= 10; floor += 1) {
  const button = document.createElement('button');
  button.className = 'nav-item floor-item';
  button.textContent = `Tầng ${floor}`;
  button.dataset.floor = String(floor);
  floorNav.appendChild(button);
  floorButtons.push(button);
}

const viewButtons = document.querySelectorAll('[data-view]');
const panes = document.querySelectorAll('.view-pane');

function showView(viewName) {
  panes.forEach((pane) => pane.classList.toggle('active', pane.id === `view-${viewName}`));
  document.querySelectorAll('.toggle-pill').forEach((button) => {
    button.classList.toggle('active', button.dataset.view === viewName);
  });
  document.querySelectorAll('.nav-item').forEach((button) => {
    button.classList.toggle('active', button.dataset.view === viewName);
  });
  userRoleLabel.textContent = viewName === 'user-map' ? 'USER' : 'ADMIN';
}

viewButtons.forEach((button) => {
  button.addEventListener('click', () => showView(button.dataset.view));
});

floorButtons.forEach((button) => {
  button.addEventListener('click', () => {
    floorButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    document.getElementById('floorTitleUser').textContent = `Tầng ${button.dataset.floor}`;
    document.getElementById('floorTitleAdmin').textContent = `Tầng ${button.dataset.floor}`;
  });
});

buildRooms(floorGridUser);
buildRooms(floorGridAdmin);
floorButtons[2].classList.add('active');
showView('user-map');