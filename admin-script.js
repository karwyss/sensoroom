/* ========================================
   SensoRoom - Admin Panel JavaScript
   Interactive Admin Features
   ======================================== */

// ========================================
// DATA STORAGE (Local Storage Simulation)
// ========================================
const defaultMessages = [
    { id: 1, date: '2024-01-15', name: 'Anna Kowalska', email: 'anna.kowalska@email.pl', phone: '123 456 789', service: 'integracja-sensoryczna', message: 'Interesuje mnie integracja sensoryczna dla mojego 5-letniego syna. Proszę o kontakt.', status: 'new' },
    { id: 2, date: '2024-01-14', name: 'Michał Nowak', email: 'm.nowak@email.pl', phone: '987 654 321', service: 'terapia-reki', message: 'Szukam terapii ręki dla córeczki 4 lata. Kiedy najbliższy wolny termin?', status: 'read' },
    { id: 3, date: '2024-01-13', name: 'Joanna Wiśniewska', email: 'j.wisniewska@email.pl', phone: '456 789 123', service: 'konsultacje', message: 'Chciałabym umówić konsultację dotyczącą rozwoju mojego dziecka.', status: 'replied' },
    { id: 4, date: '2024-01-12', name: 'Piotr Adamczyk', email: 'p.adamczyk@email.pl', phone: '321 654 987', service: 'zajecia-kreatywne', message: 'Czy prowadzicie zajęcia grupowe dla dzieci 3-4 lata?', status: 'new' },
    { id: 5, date: '2024-01-11', name: 'Magdalena Lewandowska', email: 'm.lewandowska@email.pl', phone: '654 987 321', service: 'integracja-sensoryczna', message: 'Potrzebuję pilnej konsultacji - moje dziecko ma problemy z koncentracją.', status: 'new' }
];

const defaultOpinions = [
    { id: 1, name: 'Anna K.', role: 'Mama 5-latka', rating: 5, text: 'Mój syn po 6 miesiącach terapii w SensoRoom jest zupełnie innym dzieckiem. Zamiast unikać głośnych miejsc, teraz chętnie bawi się z innymi dziećmi. Ogromna zmiana!' },
    { id: 2, name: 'Michał W.', role: 'Tata 4-latki', rating: 5, text: 'Córka uwielbia chodzić na zajęcia! Pani są niesamowite - cierpliwe, ciepłe i profesjonalne. Widzę ogromny postęp w jej rozwoju motorycznym i mowie.' },
    { id: 3, name: 'Joanna L.', role: 'Mama 7-latka', rating: 5, text: 'Szukaliśmy miejsca dla naszego dziecka z ADHD. SensoRoom okazało się strzałem w dziesiątkę. Profesjonalne podejście i widoczne efekty po pierwszych zajęciach!' },
    { id: 4, name: 'Piotr R.', role: 'Tata 3-latka', rating: 5, text: 'Polecam każdemu rodzicowi! Przemiła atmosfera, piękne wnętrza i przede wszystkim - efekty. Moje dziecko zaczęło lepiej spać i jest spokojniejsze.' }
];

const defaultGallery = [
    { id: 1, src: 'https://images.unsplash.com/photo-1587653917159-3d9a7d2e8c1c?w=400&h=300&fit=crop', caption: 'Sala sensoryczna' },
    { id: 2, src: 'https://images.unsplash.com/photo-1596464716127-f9a8272028c4?w=400&h=300&fit=crop', caption: 'Zajęcia integracji sensorycznej' },
    { id: 3, src: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1ef4d?w=400&h=300&fit=crop', caption: 'Terapia ręki - ćwiczenia' },
    { id: 4, src: 'https://images.unsplash.com/photo-1618842676088-c4d48a6a7c9d?w=400&h=300&fit=crop', caption: 'Zajęcia kreatywne' },
    { id: 5, src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop', caption: 'Materiały terapeutyczne' },
    { id: 6, src: 'https://images.unsplash.com/photo-1560785496-3c9d27877182?w=400&h=300&fit=crop', caption: 'Przestrzeń zabawy' }
];

const defaultServices = [
    { id: 1, icon: 'fa-puzzle-piece', name: 'Integracja Sensoryczna', description: 'Profesjonalna terapia SI dla dzieci z zaburzeniami przetwarzania sensorycznego.', age: '3-12 lat', duration: '45 min' },
    { id: 2, icon: 'fa-hand-holding-medical', name: 'Terapia Ręki', description: 'Specjalistyczna terapia usprawniająca motorykę małą.', age: '4-10 lat', duration: '45 min' },
    { id: 3, icon: 'fa-palette', name: 'Zajęcia Kreatywne', description: 'Rozwijające zajęcia plastyczne, muzyczne i teatralne.', age: '3-8 lat', duration: '60 min' },
    { id: 4, icon: 'fa-comments', name: 'Indywidualne Konsultacje', description: 'Profesjonalne konsultacje dla rodziców.', age: 'rodzice', duration: '60 min' }
];

// Initialize data if not exists
if (!localStorage.getItem('sensoroom_messages')) {
    localStorage.setItem('sensoroom_messages', JSON.stringify(defaultMessages));
}

if (!localStorage.getItem('sensoroom_opinions')) {
    localStorage.setItem('sensoroom_opinions', JSON.stringify(defaultOpinions));
}

if (!localStorage.getItem('sensoroom_gallery')) {
    localStorage.setItem('sensoroom_gallery', JSON.stringify(defaultGallery));
}

if (!localStorage.getItem('sensoroom_services')) {
    localStorage.setItem('sensoroom_services', JSON.stringify(defaultServices));
}

// ========================================
// AUTHENTICATION
// ========================================
const loginForm = document.getElementById('loginForm');
const loginScreen = document.getElementById('loginScreen');
const adminPanel = document.getElementById('adminPanel');
const logoutBtn = document.getElementById('logoutBtn');

// Check if already logged in
if (sessionStorage.getItem('adminLoggedIn')) {
    loginScreen.style.display = 'none';
    adminPanel.style.display = 'flex';
    initAdmin();
}

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Demo credentials
    if (username === 'admin' && password === 'sensoroom123') {
        sessionStorage.setItem('adminLoggedIn', 'true');
        loginScreen.style.display = 'none';
        adminPanel.style.display = 'flex';
        initAdmin();
    } else {
        alert('Nieprawidłowy login lub hasło!');
    }
});

logoutBtn.addEventListener('click', function() {
    sessionStorage.removeItem('adminLoggedIn');
    loginScreen.style.display = 'flex';
    adminPanel.style.display = 'none';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
});

// ========================================
// ADMIN INITIALIZATION
// ========================================
function initAdmin() {
    updateDateTime();
    setInterval(updateDateTime, 1000);
    loadMessages();
    loadOpinions();
    loadGallery();
    loadServices();
    setupNavigation();
    setupModals();
}

function updateDateTime() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = now.toLocaleDateString('pl-PL', options);
    document.getElementById('currentTime').textContent = now.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
}

// ========================================
// NAVIGATION
// ========================================
function setupNavigation() {
    const navItems = document.querySelectorAll('.sidebar-nav li');
    const pageTitle = document.getElementById('pageTitle');
    
    const titles = {
        dashboard: 'Dashboard',
        messages: 'Wiadomości',
        opinions: 'Opinie',
        gallery: 'Galeria',
        services: 'Usługi',
        settings: 'Ustawienia'
    };
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            
            // Update active state
            navItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            // Show section
            document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
            document.getElementById(section).classList.add('active');
            
            // Update title
            pageTitle.textContent = titles[section];
            
            // Close mobile menu
            document.querySelector('.sidebar').classList.remove('active');
        });
    });
    
    // Menu toggle for mobile
    const menuToggle = document.getElementById('menuToggle');
    menuToggle.addEventListener('click', () => {
        document.querySelector('.sidebar').classList.toggle('active');
    });
}

// ========================================
// MESSAGES MANAGEMENT
// ========================================
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('sensoroom_messages')) || [];
    const tbody = document.getElementById('messagesTableBody');
    const recentMessages = document.getElementById('recentMessages');
    
    // Update stats
    document.getElementById('totalMessages').textContent = messages.length;
    document.getElementById('msgBadge').textContent = messages.filter(m => m.status === 'new').length;
    
    // Table body
    tbody.innerHTML = messages.map(msg => `
        <tr>
            <td>${formatDate(msg.date)}</td>
            <td>${msg.name}</td>
            <td>${msg.email}</td>
            <td>${msg.phone || '-'}</td>
            <td>${getServiceName(msg.service)}</td>
            <td>${truncate(msg.message, 50)}</td>
            <td><span class="status-badge ${msg.status}">${getStatusName(msg.status)}</span></td>
            <td>
                <div class="action-btns">
                    <button class="action-btn view" onclick="viewMessage(${msg.id})" title="Zobacz"><i class="fas fa-eye"></i></button>
                    <button class="action-btn delete" onclick="deleteMessage(${msg.id})" title="Usuń"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        </tr>
    `).join('');
    
    // Recent messages in dashboard
    recentMessages.innerHTML = messages.slice(0, 3).map(msg => `
        <div class="message-item">
            <div class="message-avatar">${msg.name.charAt(0)}</div>
            <div class="message-content">
                <div class="message-name">${msg.name}</div>
                <div class="message-preview">${truncate(msg.message, 40)}</div>
            </div>
            <div class="message-time">${formatDate(msg.date)}</div>
        </div>
    `).join('');
}

function viewMessage(id) {
    const messages = JSON.parse(localStorage.getItem('sensoroom_messages'));
    const msg = messages.find(m => m.id === id);
    
    if (msg) {
        alert(`Wiadomość od: ${msg.name}\n\n${msg.message}`);
        
        // Mark as read
        msg.status = 'read';
        localStorage.setItem('sensoroom_messages', JSON.stringify(messages));
        loadMessages();
    }
}

function deleteMessage(id) {
    if (confirm('Czy na pewno chcesz usunąć tę wiadomość?')) {
        let messages = JSON.parse(localStorage.getItem('sensoroom_messages'));
        messages = messages.filter(m => m.id !== id);
        localStorage.setItem('sensoroom_messages', JSON.stringify(messages));
        loadMessages();
    }
}

// ========================================
// OPINIONS MANAGEMENT
// ========================================
function loadOpinions() {
    const opinions = JSON.parse(localStorage.getItem('sensoroom_opinions')) || [];
    const grid = document.getElementById('opinionsGrid');
    
    // Update stats
    document.getElementById('totalOpinions').textContent = opinions.length;
    
    grid.innerHTML = opinions.map(op => `
        <div class="opinion-card">
            <div class="opinion-header">
                <div class="opinion-avatar">${op.name.charAt(0)}</div>
                <div class="opinion-author-info">
                    <div class="opinion-name">${op.name}</div>
                    <div class="opinion-role">${op.role}</div>
                </div>
                <div class="opinion-rating">${'★'.repeat(op.rating)}</div>
            </div>
            <p class="opinion-text">"${op.text}"</p>
            <div class="opinion-actions">
                <button class="btn-edit" onclick="editOpinion(${op.id})"><i class="fas fa-edit"></i> Edytuj</button>
                <button class="btn-delete" onclick="deleteOpinion(${op.id})"><i class="fas fa-trash"></i> Usuń</button>
            </div>
        </div>
    `).join('');
}

function editOpinion(id) {
    const opinions = JSON.parse(localStorage.getItem('sensoroom_opinions'));
    const op = opinions.find(o => o.id === id);
    
    if (op) {
        const newText = prompt('Edytuj opinię:', op.text);
        if (newText !== null) {
            op.text = newText;
            localStorage.setItem('sensoroom_opinions', JSON.stringify(opinions));
            loadOpinions();
        }
    }
}

function deleteOpinion(id) {
    if (confirm('Czy na pewno chcesz usunąć tę opinię?')) {
        let opinions = JSON.parse(localStorage.getItem('sensoroom_opinions'));
        opinions = opinions.filter(o => o.id !== id);
        localStorage.setItem('sensoroom_opinions', JSON.stringify(opinions));
        loadOpinions();
    }
}

// ========================================
// GALLERY MANAGEMENT
// ========================================
function loadGallery() {
    const gallery = JSON.parse(localStorage.getItem('sensoroom_gallery')) || [];
    const grid = document.getElementById('galleryGrid');
    
    grid.innerHTML = gallery.map(img => `
        <div class="gallery-item">
            <img src="${img.src}" alt="${img.caption}">
            <div class="gallery-caption">${img.caption}</div>
            <div class="gallery-item-overlay">
                <button class="btn-gallery-view" onclick="viewImage('${img.src}')"><i class="fas fa-eye"></i></button>
                <button class="btn-gallery-delete" onclick="deleteImage(${img.id})"><i class="fas fa-trash"></i></button>
            </div>
        </div>
    `).join('');
}

function viewImage(src) {
    window.open(src, '_blank');
}

function deleteImage(id) {
    if (confirm('Czy na pewno chcesz usunąć to zdjęcie?')) {
        let gallery = JSON.parse(localStorage.getItem('sensoroom_gallery'));
        gallery = gallery.filter(g => g.id !== id);
        localStorage.setItem('sensoroom_gallery', JSON.stringify(gallery));
        loadGallery();
    }
}

// ========================================
// SERVICES MANAGEMENT
// ========================================
function loadServices() {
    const services = JSON.parse(localStorage.getItem('sensoroom_services')) || [];
    const list = document.getElementById('servicesList');
    
    list.innerHTML = services.map(svc => `
        <div class="service-item">
            <div class="service-icon">
                <i class="fas ${svc.icon}"></i>
            </div>
            <div class="service-info">
                <h4>${svc.name}</h4>
                <p>${svc.description}</p>
                <div class="service-meta">
                    <span><i class="fas fa-child"></i> ${svc.age}</span>
                    <span><i class="fas fa-clock"></i> ${svc.duration}</span>
                </div>
            </div>
            <div class="service-actions">
                <button class="btn-edit" onclick="editService(${svc.id})"><i class="fas fa-edit"></i></button>
            </div>
        </div>
    `).join('');
}

function editService(id) {
    alert('Funkcja edycji usług - dostępna w pełnej wersji');
}

// ========================================
// MODALS
// ========================================
function setupModals() {
    const modal = document.getElementById('contentModal');
    const modalClose = document.getElementById('modalClose');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    // Add Opinion Button
    document.getElementById('addOpinionBtn').addEventListener('click', () => {
        modalTitle.textContent = 'Dodaj opinię';
        modalBody.innerHTML = `
            <form id="addOpinionForm">
                <div class="form-group">
                    <label>Imię i nazwisko</label>
                    <input type="text" id="newOpinionName" required placeholder="np. Jan Kowalski">
                </div>
                <div class="form-group">
                    <label>Rola (np. Mama 5-latka)</label>
                    <input type="text" id="newOpinionRole" required placeholder="np. Mama 5-latka">
                </div>
                <div class="form-group">
                    <label>Ocena (1-5)</label>
                    <select id="newOpinionRating">
                        <option value="5">★★★★★</option>
                        <option value="4">★★★★☆</option>
                        <option value="3">★★★☆☆</option>
                        <option value="2">★★☆☆☆</option>
                        <option value="1">★☆☆☆☆</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Opinia</label>
                    <textarea id="newOpinionText" required placeholder="Wpisz treść opinii..."></textarea>
                </div>
                <button type="submit" class="btn-save">Dodaj opinię</button>
            </form>
        `;
        
        document.getElementById('addOpinionForm').addEventListener('submit', function(e) {
            e.preventDefault();
            addOpinion();
        });
        
        modal.classList.add('active');
    });
    
    // Add Photo Button
    document.getElementById('addPhotoBtn').addEventListener('click', () => {
        modalTitle.textContent = 'Dodaj zdjęcie';
        modalBody.innerHTML = `
            <form id="addPhotoForm">
                <div class="form-group">
                    <label>URL zdjęcia</label>
                    <input type="url" id="newPhotoSrc" required placeholder="https://...">
                </div>
                <div class="form-group">
                    <label>Opis</label>
                    <input type="text" id="newPhotoCaption" required placeholder="np. Sala sensoryczna">
                </div>
                <button type="submit" class="btn-save">Dodaj zdjęcie</button>
            </form>
        `;
        
        document.getElementById('addPhotoForm').addEventListener('submit', function(e) {
            e.preventDefault();
            addPhoto();
        });
        
        modal.classList.add('active');
    });
    
    // Close modal
    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

function addOpinion() {
    const name = document.getElementById('newOpinionName').value;
    const role = document.getElementById('newOpinionRole').value;
    const rating = parseInt(document.getElementById('newOpinionRating').value);
    const text = document.getElementById('newOpinionText').value;
    
    const opinions = JSON.parse(localStorage.getItem('sensoroom_opinions'));
    const newOpinion = {
        id: Date.now(),
        name,
        role,
        rating,
        text
    };
    
    opinions.push(newOpinion);
    localStorage.setItem('sensoroom_opinions', JSON.stringify(opinions));
    
    document.getElementById('contentModal').classList.remove('active');
    loadOpinions();
}

function addPhoto() {
    const src = document.getElementById('newPhotoSrc').value;
    const caption = document.getElementById('newPhotoCaption').value;
    
    const gallery = JSON.parse(localStorage.getItem('sensoroom_gallery'));
    const newPhoto = {
        id: Date.now(),
        src,
        caption
    };
    
    gallery.push(newPhoto);
    localStorage.setItem('sensoroom_gallery', JSON.stringify(gallery));
    
    document.getElementById('contentModal').classList.remove('active');
    loadGallery();
}

// ========================================
// HELPER FUNCTIONS
// ========================================
function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function truncate(str, length) {
    return str.length > length ? str.substring(0, length) + '...' : str;
}

function getServiceName(service) {
    const names = {
        'integracja-sensoryczna': 'Integracja sensoryczna',
        'terapia-reki': 'Terapia ręki',
        'zajecia-kreatywne': 'Zajęcia kreatywne',
        'konsultacje': 'Konsultacje',
        'inne': 'Inne'
    };
    return names[service] || service;
}

function getStatusName(status) {
    const names = {
        'new': 'Nowa',
        'read': 'Przeczytana',
        'replied': 'Odpowiedziana'
    };
    return names[status] || status;
}

// Make functions globally available
window.viewMessage = viewMessage;
window.deleteMessage = deleteMessage;
window.editOpinion = editOpinion;
window.deleteOpinion = deleteOpinion;
window.viewImage = viewImage;
window.deleteImage = deleteImage;
window.editService = editService;

console.log('SensoRoom Admin Panel - załadowany');