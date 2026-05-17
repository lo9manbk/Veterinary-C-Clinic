document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = VET_DATA.services.map(service => `
    <article class="service-card">
      <span class="badge">${service.icon} ${service.price}</span>
      <h2>${service.name}</h2>
      <p>${service.description}</p>
    </article>
  `).join('');
});
