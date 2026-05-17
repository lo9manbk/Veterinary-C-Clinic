document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  const homeDoctors = document.getElementById('homeDoctors');
  if (homeDoctors && window.VET_DATA !== null) {
    homeDoctors.innerHTML = VET_DATA.doctors
      .filter(doctor => doctor.available)
      .slice(0, 4)
      .map(doctor => `<div class="mini-doctor"><strong>${doctor.name}</strong><span>${doctor.specialty}</span><br><small>${doctor.hours}</small></div>`)
      .join('');
  }
});
