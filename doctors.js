document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('doctorsGrid');
  const search = document.getElementById('doctorSearch');
  const filter = document.getElementById('specialtyFilter');
  const specialties = [...new Set(VET_DATA.doctors.map(d => d.specialty))];

  filter.innerHTML += specialties.map(s => `<option value="${s}">${s}</option>`).join('');

  function renderDoctors() {
    const query = search.value.trim();
    const specialty = filter.value;
    const doctors = VET_DATA.doctors.filter(doctor => {
      const matchesQuery = doctor.name.includes(query) || doctor.specialty.includes(query);
      const matchesSpecialty = specialty === 'all' || doctor.specialty === specialty;
      return matchesQuery && matchesSpecialty;
    });

    grid.innerHTML = doctors.map(doctor => `
      <article class="doctor-card">
        <span class="badge">${doctor.specialty}</span>
        <h2>${doctor.name}</h2>
        <p>${doctor.bio}</p>
        <div class="doctor-meta">
          <span>📅 ${doctor.days}</span>
          <span>🕒 ${doctor.hours}</span>
          <span class="${doctor.available ? 'available' : 'busy'}">${doctor.available ? 'متوفر للحجز' : 'غير متوفر حاليًا'}</span>
        </div>
      </article>
    `).join('') || '<div class="empty-state">لا توجد نتائج مطابقة.</div>';
  }

  search.addEventListener('input', renderDoctors);
  filter.addEventListener('change', renderDoctors);
  renderDoctors();
});
