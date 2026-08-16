// State Management & Default Mock Data
const INITIAL_DATA = [
  {
    id: "pdf-1",
    title: "Latihan Soal Polinomial & Aljabar",
    description: "Kumpulan soal persiapan Ulangan Harian dan UTS Matematika Lanjut.",
    file_url: "https://raw.githubusercontent.com/mozilla/pdf.js/ba2edeae/examples/learning/helloworld.pdf",
    category: "Soal",
    subject: "Matematika",
    grade: "XI",
    year: "2026",
    tags: ["Polinomial", "Aljabar", "Latihan"],
    file_size: "1.2 MB",
    views: 142,
    created_at: "2026-02-10"
  },
  {
    id: "pdf-2",
    title: "Rangkuman Hukum Newton & Kinematika",
    description: "Catatan rumus ringkas dan konsep dasar Hukum I, II, dan III Newton.",
    file_url: "https://raw.githubusercontent.com/mozilla/pdf.js/ba2edeae/examples/learning/helloworld.pdf",
    category: "Rangkuman",
    subject: "Fisika",
    grade: "X",
    year: "2025",
    tags: ["Gaya", "Kinematika", "Rumus"],
    file_size: "850 KB",
    views: 89,
    created_at: "2026-01-15"
  }
];

let documents = JSON.parse(localStorage.getItem('pdf_documents')) || INITIAL_DATA;
let activeFilters = { search: '', category: '', subject: '', grade: '', year: '' };

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  saveData();
  renderDashboard();
  renderTable();
  updateStats();
});

function saveData() {
  localStorage.setItem('pdf_documents', JSON.stringify(documents));
}

// UI Navigation Switcher
function switchView(viewName) {
  document.querySelectorAll('main > section').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.remove('bg-brand-50', 'dark:bg-brand-900/40', 'text-brand-600', 'dark:text-brand-400');
  });

  if (viewName === 'dashboard') {
    document.getElementById('view-dashboard').classList.remove('hidden');
    document.getElementById('nav-dashboard').classList.add('bg-brand-50', 'dark:bg-brand-900/40', 'text-brand-600', 'dark:text-brand-400');
  } else if (viewName === 'all') {
    document.getElementById('view-collection').classList.remove('hidden');
    document.getElementById('nav-all').classList.add('bg-brand-50', 'dark:bg-brand-900/40', 'text-brand-600', 'dark:text-brand-400');
  } else if (viewName === 'admin') {
    document.getElementById('view-admin').classList.remove('hidden');
    document.getElementById('nav-admin').classList.add('bg-brand-50', 'dark:bg-brand-900/40', 'text-brand-600', 'dark:text-brand-400');
  }
}

// Render Dashboard Data
function renderDashboard() {
  const recentGrid = document.getElementById('recent-grid');
  recentGrid.innerHTML = '';
  
  const recentDocs = [...documents].reverse().slice(0, 3);
  recentDocs.forEach(doc => {
    const card = document.createElement('div');
    card.className = "bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col justify-between cursor-pointer hover:border-brand-500 transition shadow-sm";
    card.onclick = () => openModal(doc.id);
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between mb-2">
          <span class="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded bg-brand-50 dark:bg-brand-950 text-brand-600">${doc.category}</span>
          <span class="text-xs text-slate-400">${doc.grade}</span>
        </div>
        <h4 class="font-bold text-sm mb-1 line-clamp-1">${doc.title}</h4>
        <p class="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">${doc.description}</p>
      </div>
      <div class="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-700/50">
        <span>${doc.subject}</span>
        <span>${doc.views} views</span>
      </div>
    `;
    recentGrid.appendChild(card);
  });
}

// Render Collection Table
function renderTable() {
  const tbody = document.getElementById('document-table-body');
  const emptyState = document.getElementById('empty-state');
  tbody.innerHTML = '';

  const filtered = documents.filter(doc => {
    const matchSearch = doc.title.toLowerCase().includes(activeFilters.search) ||
                        doc.tags.some(t => t.toLowerCase().includes(activeFilters.search)) ||
                        doc.subject.toLowerCase().includes(activeFilters.search);
    const matchCategory = !activeFilters.category || doc.category === activeFilters.category;
    const matchSubject = !activeFilters.subject || doc.subject === activeFilters.subject;
    const matchGrade = !activeFilters.grade || doc.grade === activeFilters.grade;
    const matchYear = !activeFilters.year || doc.year === activeFilters.year;

    return matchSearch && matchCategory && matchSubject && matchGrade && matchYear;
  });

  if (filtered.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');

  filtered.forEach(doc => {
    const row = document.createElement('tr');
    row.className = "hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition";
    row.innerHTML = `
      <td class="p-4 font-medium flex items-center gap-3">
        <i data-lucide="file-text" class="w-4 h-4 text-brand-600 shrink-0"></i>
        <span>${doc.title}</span>
      </td>
      <td class="p-4"><span class="px-2 py-1 rounded-md text-xs bg-slate-100 dark:bg-slate-700">${doc.category}</span></td>
      <td class="p-4 text-slate-500 dark:text-slate-400">${doc.subject}</td>
      <td class="p-4 text-slate-500 dark:text-slate-400">${doc.grade}</td>
      <td class="p-4 text-slate-500 dark:text-slate-400">${doc.year}</td>
      <td class="p-4">
        <div class="flex flex-wrap gap-1">
          ${doc.tags.map(t => `<span class="text-[10px] px-1.5 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-500 rounded">${t}</span>`).join('')}
        </div>
      </td>
      <td class="p-4 text-right">
        <button onclick="openModal('${doc.id}')" class="px-3 py-1.5 bg-brand-600 text-white rounded-lg text-xs font-medium hover:bg-brand-700 transition">Buka</button>
      </td>
    `;
    tbody.appendChild(row);
  });
  lucide.createIcons();
}

// Stats Calculator
function updateStats() {
  document.getElementById('stat-total-pdf').innerText = documents.length;
  document.getElementById('stat-total-categories').innerText = new Set(documents.map(d => d.category)).size;
  document.getElementById('stat-total-subjects').innerText = new Set(documents.map(d => d.subject)).size;
  document.getElementById('stat-total-views').innerText = documents.reduce((acc, d) => acc + d.views, 0);
}

// Search & Filtering Handlers
function handleSearch(val) {
  activeFilters.search = val.toLowerCase();
  switchView('all');
  renderTable();
}

function filterByCategory(cat) {
  activeFilters.category = cat;
  document.getElementById('filter-category').value = cat;
  switchView('all');
  renderTable();
}

function applyFilters() {
  activeFilters.grade = document.getElementById('filter-grade').value;
  activeFilters.category = document.getElementById('filter-category').value;
  activeFilters.subject = document.getElementById('filter-subject').value;
  activeFilters.year = document.getElementById('filter-year').value;
  renderTable();
}

function resetFilters() {
  activeFilters = { search: '', category: '', subject: '', grade: '', year: '' };
  document.getElementById('global-search').value = '';
  document.getElementById('filter-grade').value = '';
  document.getElementById('filter-category').value = '';
  document.getElementById('filter-subject').value = '';
  document.getElementById('filter-year').value = '';
  renderTable();
}

// Modal & Viewer Control
function openModal(id) {
  const doc = documents.find(d => d.id === id);
  if (!doc) return;

  doc.views += 1;
  saveData();
  updateStats();

  document.getElementById('modal-title').innerText = doc.title;
  document.getElementById('modal-subtitle').innerText = `${doc.category} • ${doc.subject} (Kelas ${doc.grade})`;
  document.getElementById('pdf-frame').src = doc.file_url;
  document.getElementById('modal-download').href = doc.file_url;
  
  document.getElementById('pdf-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('pdf-modal').classList.add('hidden');
  document.getElementById('pdf-frame').src = '';
}

// Admin Form Handler
function handleUpload(e) {
  e.preventDefault();
  
  const newDoc = {
    id: `pdf-${Date.now()}`,
    title: document.getElementById('admin-title').value,
    category: document.getElementById('admin-category').value,
    subject: document.getElementById('admin-subject').value,
    grade: document.getElementById('admin-grade').value,
    year: document.getElementById('admin-year').value,
    file_url: document.getElementById('admin-url').value,
    tags: document.getElementById('admin-tags').value.split(',').map(t => t.trim()).filter(Boolean),
    description: document.getElementById('admin-desc').value,
    file_size: "1.0 MB",
    views: 0,
    created_at: new Date().toISOString().split('T')[0]
  };

  documents.push(newDoc);
  saveData();
  renderDashboard();
  renderTable();
  updateStats();
  
  document.getElementById('upload-form').reset();
  switchView('all');
}

// Theme Switcher
function toggleDarkMode() {
  document.documentElement.classList.toggle('dark');
}
