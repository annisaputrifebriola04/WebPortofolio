// ==================== PENGATURAN & DATA ====================
// Ubah bagian ini sesuai data Anda.

// Email tujuan formulir kontak
const EMAIL = 'annisafebriola19@gmail.com';

const skills = [
  ['HTML', 90],
  ['CSS', 85],
  ['JavaScript', 75],
  ['Tailwind CSS', 80],
  ['Git & GitHub', 70],
  ['Desain responsif', 85],
];

// link: isi dengan alamat repositori/demo proyek.
// Kosongkan ('') kalau belum ada, tombolnya tidak akan ditampilkan.
const projects = [
  {
    title: 'Toko Buku Online',
    desc: 'Katalog buku dengan pencarian dan keranjang belanja sederhana.',
    category: 'Web',
    stack: ['HTML', 'CSS', 'JS'],
    link: '',
  },
  {
    title: 'Aplikasi To-Do List',
    desc: 'Catat dan tandai tugas harian, data tersimpan di browser.',
    category: 'Web',
    stack: ['JS', 'Tailwind'],
    link: '',
  },
  {
    title: 'Toko Online UMKM',
    desc: 'Katalog produk lokal dengan foto, harga, dan tombol pesan lewat WhatsApp.',
    category: 'Desain',
    stack: ['HTML', 'Tailwind'],
    link: '',
  },
  {
    title: 'Kalkulator IPK',
    desc: 'Hitung IPK per semester dari nilai dan jumlah SKS.',
    category: 'Tugas kuliah',
    stack: ['HTML', 'JS'],
    link: '',
  },
  {
    title: 'Blog Pribadi',
    desc: 'Blog statis berisi catatan belajar pemrograman web.',
    category: 'Web',
    stack: ['HTML', 'CSS'],
    link: '',
  },
  {
    title: 'Dashboard Cuaca',
    desc: 'Menampilkan prakiraan cuaca kota pilihan dalam kartu ringkas.',
    category: 'Tugas kuliah',
    stack: ['JS', 'CSS'],
    link: '',
  },
];

// ==================== SKILLS ====================
const skillList = document.getElementById('skillList');

skillList.innerHTML = skills
  .map(([name, level]) => `
    <div>
      <div class="flex justify-between mb-2 font-semibold">
        <span>${name}</span>
        <span class="muted">${level}%</span>
      </div>
      <div class="bar" role="progressbar"
        aria-valuenow="${level}" aria-valuemin="0" aria-valuemax="100"
        aria-label="${name}">
        <i data-w="${level}"></i>
      </div>
    </div>`)
  .join('');

// Isi bar saat bagian Kemampuan terlihat di layar
const skillObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    entry.target.querySelectorAll('i').forEach((bar) => {
      bar.style.width = bar.dataset.w + '%';
    });
    observer.unobserve(entry.target);
  });
}, { threshold: 0.3 });

skillObserver.observe(skillList);


// ==================== PROJECTS + FILTER ====================
const projectGrid = document.getElementById('projectGrid');
const filters = document.getElementById('filters');

const categories = ['Semua', ...new Set(projects.map((p) => p.category))];

filters.innerHTML = categories
  .map((cat, i) => `
    <button class="chip" aria-pressed="${i === 0}" data-category="${cat}">
      ${cat}
    </button>`)
  .join('');

function renderProjects(category) {
  const visible = projects.filter(
    (p) => category === 'Semua' || p.category === category
  );

  projectGrid.innerHTML = visible
    .map((p) => `
      <article class="card p-6 flex flex-col gap-3">
        <p class="muted text-sm">${p.category}</p>
        <h3 class="text-2xl font-semibold">${p.title}</h3>
        <p class="muted">${p.desc}</p>
        <div class="flex flex-wrap gap-2 mt-auto pt-2">
          ${p.stack.map((s) => `<span class="tag">${s}</span>`).join('')}
        </div>
        ${p.link
          ? `<a href="${p.link}" target="_blank" rel="noopener"
               class="font-semibold underline" style="color: var(--accent)">
               Lihat proyek
             </a>`
          : ''}
      </article>`)
    .join('');
}

filters.addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (!button) return;

  filters.querySelectorAll('button').forEach((b) => {
    b.setAttribute('aria-pressed', b === button);
  });
  renderProjects(button.dataset.category);
});

renderProjects('Semua');


// ==================== MENU MOBILE ====================
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

function closeMobileMenu() {
  mobileMenu.classList.add('hidden');
  mobileMenu.classList.remove('flex');
  burger.setAttribute('aria-expanded', false);
}

burger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('hidden') === false;
  mobileMenu.classList.toggle('flex', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
});

// Tutup menu setelah salah satu tautan diklik
mobileMenu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') closeMobileMenu();
});

// Tutup menu dengan tombol Esc
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMobileMenu();
});

// Tutup menu otomatis saat layar melebar ke ukuran desktop
window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
  if (e.matches) closeMobileMenu();
});


// ==================== MENU AKTIF SAAT SCROLL ====================
const menuLinks = document.querySelectorAll('#menu a');
const sections = [...document.querySelectorAll('main section')];

function setActiveLink() {
  const position = window.scrollY + 120;
  let current = sections[0].id;

  sections.forEach((section) => {
    if (section.offsetTop <= position) current = section.id;
  });

  menuLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();


// ==================== FORMULIR KONTAK ====================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMsg');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('nama').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('pesan').value.trim();

  if (!name || !message) {
    formMessage.textContent = 'Isi nama dan pesan terlebih dahulu.';
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    formMessage.textContent = 'Masukkan alamat email yang valid.';
    return;
  }

  formMessage.textContent = 'Membuka aplikasi email Anda…';

  const subject = encodeURIComponent('Pesan dari ' + name);
  const body = encodeURIComponent(message + '\n\n' + email);
  location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
});


// ==================== FOOTER ====================
document.getElementById('year').textContent = new Date().getFullYear();