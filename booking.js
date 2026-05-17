document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('bookingForm');
  const doctorSelect = document.getElementById('doctorSelect');
  const serviceSelect = document.getElementById('serviceSelect');
  const list = document.getElementById('appointmentsList');
  const message = document.getElementById('formMessage');
  const clearBtn = document.getElementById('clearBookings');
  const storageKey = 'vetClinicBookings';

  serviceSelect.innerHTML = '<option value="">اختر الخدمة</option>' + VET_DATA.services.map(s => `<option>${s.name}</option>`).join('');
  doctorSelect.innerHTML = '<option value="">اختر الطبيب</option>' + VET_DATA.doctors
    .filter(d => d.available)
    .map(d => `<option>${d.name} - ${d.specialty}</option>`).join('');

  function getBookings() {
    return JSON.parse(localStorage.getItem(storageKey) || '[]');
  }

  function saveBookings(bookings) {
    localStorage.setItem(storageKey, JSON.stringify(bookings));
  }

  function renderBookings() {
    const bookings = getBookings();
    if (!bookings.length) {
      list.innerHTML = '<div class="empty-state">لا توجد حجوزات بعد.</div>';
      return;
    }
    list.innerHTML = bookings.map((item, index) => `
      <article class="appointment-item">
        <h3>${item.pet} مع ${item.doctor}</h3>
        <p>👤 ${item.owner} - ${item.phone}</p>
        <p>🐾 ${item.petType} | ${item.service}</p>
        <p>📅 ${item.date} عند ${item.time}</p>
        ${item.notes ? `<p>📝 ${item.notes}</p>` : ''}
        <button class="btn ghost" data-delete="${index}">حذف</button>
      </article>
    `).join('');
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const bookings = getBookings();
    bookings.unshift(data);
    saveBookings(bookings);
    form.reset();
    message.textContent = 'تم تسجيل الحجز بنجاح.';
    renderBookings();
  });

  list.addEventListener('click', event => {
    const index = event.target.dataset.delete;
    if (index !== undefined) {
      const bookings = getBookings();
      bookings.splice(Number(index), 1);
      saveBookings(bookings);
      renderBookings();
    }
  });

  clearBtn.addEventListener('click', () => {
    localStorage.removeItem(storageKey);
    renderBookings();
  });

  renderBookings();
});
