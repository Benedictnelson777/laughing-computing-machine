// Resource Data
const resources = [
    {
        type: 'PDF GUIDE',
        title: 'Understanding Autism: A Kenyan Parent\'s Guide',
        description: 'Simple, culturally-relevant explanation of autism, early signs to watch for, and first steps after diagnosis.',
        meta: ['📄 4 pages', '⏱️ 5 min read', '🌍 English & Kiswahili']
    },
    {
        type: 'LEGAL TEMPLATE',
        title: 'Your Child\'s Educational Rights in Kenya',
        description: 'Know your child\'s constitutional rights, how to request school accommodations, and template letters.',
        meta: ['📄 3 pages + letter', '⚖️ Based on Article 54']
    },
    {
        type: 'DIRECTORY',
        title: 'Finding Support Services in Kenya',
        description: 'Updated list of autism therapists, diagnostic centers, and support organizations across Kenya.',
        meta: ['📍 By region', '📅 Updated Dec 2024']
    },
    {
        type: 'ACTIVITY GUIDE',
        title: 'Therapy Activities You Can Do at Home',
        description: 'Simple sensory activities using everyday materials available in Kenya. No expensive equipment needed.',
        meta: ['📄 6 pages', '🎨 15+ activities']
    },
    {
        type: 'QUICK START',
        title: 'First Steps After Autism Diagnosis',
        description: 'What to do in the first 30 days: finding professionals, starting intervention, accessing support.',
        meta: ['📄 2 pages', '✅ Step-by-step checklist']
    },
    {
        type: 'SUPPORT GROUP INFO',
        title: 'How to Join a DTSK Support Group',
        description: 'Information on monthly parent support meetings, what to expect, and how to start your own local group.',
        meta: ['📄 1 page', '📅 Meeting schedule included']
    }
];

// Membership Types Data
const membershipTypes = [
    {
        name: 'Individual/Family',
        price: 'KSh 2,000',
        period: 'per year',
        popular: true,
        features: [
            'For parents, caregivers, autistic individuals',
            'Full access to all membership benefits',
            'Covers entire household',
            'Voting rights in AGM',
            'Member ID card'
        ]
    },
    {
        name: 'Professional',
        price: 'KSh 3,000',
        period: 'per year',
        features: [
            'For therapists, teachers, healthcare workers',
            'All individual membership benefits',
            'Listed in DTSK provider directory',
            'Continuing education credits',
            'Networking opportunities'
        ]
    },
    {
        name: 'Student',
        price: 'KSh 1,000',
        period: 'per year',
        features: [
            'For university/college students',
            'Full membership benefits',
            'Valid student ID required',
            'Research collaboration opportunities',
            'Mentorship from professionals'
        ]
    },
    {
        name: 'Lifetime Member',
        price: 'KSh 20,000',
        period: 'one-time payment',
        features: [
            'Never renew again',
            'All membership benefits for life',
            'Special recognition at events',
            'Legacy giving opportunities',
            'Priority consideration for leadership roles'
        ]
    }
];

// Render Resources
function renderResources() {
    const grid = document.getElementById('resourceGrid');
    if (!grid) return;

    grid.innerHTML = resources.map(resource => `
        <div class="resource-card">
            <span class="resource-type">${resource.type}</span>
            <h4>${resource.title}</h4>
            <p class="description">${resource.description}</p>
            <div class="resource-meta">
                ${resource.meta.map(m => `<span>${m}</span>`).join('')}
            </div>
            <a href="#" class="download-btn" onclick="showDownloadModal('${resource.title.replace(/'/g, "\\'")}'); return false;">
                📥 Download Free PDF
            </a>
        </div>
    `).join('');
}

// Render Membership Types
function renderMembershipTypes() {
    const grid = document.getElementById('membershipTypes');
    if (!grid) return;

    grid.innerHTML = membershipTypes.map(type => `
        <div class="type-card">
            ${type.popular ? '<span class="popular-badge">MOST POPULAR</span>' : ''}
            <h3>${type.name}</h3>
            <div class="price">${type.price}</div>
            <div class="period">${type.period}</div>
            <ul>
                ${type.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
        </div>
    `).join('');
}

// Render Membership Form
function renderMembershipForm() {
    const form = document.getElementById('membershipForm');
    if (!form) return;

    form.innerHTML = `
        <div class="form-group">
            <label>Full Name *</label>
            <input type="text" id="memberName" required>
        </div>
        
        <div class="form-group">
            <label>Email Address *</label>
            <input type="email" id="memberEmail" required>
        </div>
        
        <div class="form-group">
            <label>Create Password *</label>
            <input type="password" id="memberPass" required minlength="6">
        </div>
        
        <div class="form-group">
            <label>Phone Number *</label>
            <input type="tel" id="memberPhone" required placeholder="0700000000">
        </div>
        
        <div class="form-group">
            <label>County *</label>
            <select id="memberCounty" required>
                <option value="">Select your county</option>
                <option value="Nairobi">Nairobi</option>
                <option value="Kiambu">Kiambu</option>
                <option value="Mombasa">Mombasa</option>
                <option value="Kisumu">Kisumu</option>
                <option value="Nakuru">Nakuru</option>
                <option value="other">Other</option>
            </select>
        </div>
        
        <div class="form-group">
            <label>Membership Type *</label>
            <select id="memberType" required>
                <option value="">Choose membership type</option>
                <option value="individual">Individual/Family - KSh 2,000/year</option>
                <option value="professional">Professional - KSh 3,000/year</option>
                <option value="student">Student - KSh 1,000/year</option>
                <option value="lifetime">Lifetime - KSh 20,000 (one-time)</option>
            </select>
        </div>
        
        <div class="form-group">
            <label>Additional Comments (Optional)</label>
            <textarea id="memberComments" rows="4" placeholder="Any questions or special requests?"></textarea>
        </div>
        
        <button type="submit" class="pathway-button membership" style="margin-top: 20px;">
            Complete Registration →
        </button>
    `;

    form.addEventListener('submit', handleMembershipSubmit);
}

// Modal Functions
function showDownloadModal(resourceName) {
    if (currentUser) {
        alert(`✅ Authenticated! Your download for "${resourceName}" is starting now...\n\nThank you for being a DTSK member!`);
        return;
    }
    document.getElementById('resourceName').textContent = resourceName;
    document.getElementById('downloadModal').classList.add('active');
}

function closeModal() {
    document.getElementById('downloadModal').classList.remove('active');
}

// --- Auth System Logic ---

let currentUser = JSON.parse(localStorage.getItem('dtsk_user')) || null;

function openAuthModal(type) {
    const modal = document.getElementById('authModal');
    const content = document.getElementById('authContent');
    renderAuthForm(type);
    modal.classList.add('active');
}

function closeAuthModal() {
    document.getElementById('authModal').classList.remove('active');
}

function renderAuthForm(type, targetId = 'authContent') {
    const container = document.getElementById(targetId);
    if (!container) return;

    if (type === 'login') {
        container.innerHTML = `
            <div class="auth-form-container">
                <form class="auth-form" onsubmit="handleLogin(event)">
                    <div class="form-group">
                        <label>Email Address</label>
                        <input type="email" id="loginEmail" required>
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" id="loginPass" required>
                    </div>
                    <button type="submit" class="pathway-button">Login</button>
                    <div class="switch-auth-mode">
                        Don't have an account? <a href="register.html" class="switch-auth-link">Join us</a>
                    </div>
                </form>
            </div>
        `;
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPass').value;

    const users = JSON.parse(localStorage.getItem('dtsk_users')) || [];
    if (users.find(u => u.email === email)) {
        alert('❌ This email is already registered. Please login instead.');
        return;
    }

    const newUser = { name, email, pass };
    users.push(newUser);
    localStorage.setItem('dtsk_users', JSON.stringify(users));

    // Auto login
    currentUser = newUser;
    localStorage.setItem('dtsk_user', JSON.stringify(currentUser));

    alert(`🎉 Registration successful! Welcome to the community, ${name}!`);
    const modal = document.getElementById('authModal');
    if (modal && modal.classList.contains('active')) modal.classList.remove('active');
    updateUserMenu();

    if (window.location.pathname.includes('register.html') || window.location.pathname.includes('login.html')) {
        window.location.href = 'index.html';
    }
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPass').value;

    const users = JSON.parse(localStorage.getItem('dtsk_users')) || [];
    const user = users.find(u => u.email === email && u.pass === pass);

    if (user) {
        currentUser = user;
        localStorage.setItem('dtsk_user', JSON.stringify(currentUser));
        alert(`👋 Welcome back, ${user.name}!`);
        const modal = document.getElementById('authModal');
        if (modal && modal.classList.contains('active')) modal.classList.remove('active');
        updateUserMenu();

        if (window.location.pathname.includes('register.html') || window.location.pathname.includes('login.html')) {
            window.location.href = 'index.html';
        }
    } else {
        alert('❌ Invalid email or password. Please try again.');
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('dtsk_user');
    updateUserMenu();
    alert('Logged out successfully.');
}

function updateUserMenu() {
    const menu = document.getElementById('userMenu');
    if (!menu) return;

    if (currentUser) {
        menu.innerHTML = `
            <div class="user-greeting">
                <span>Hi, ${currentUser.name.split(' ')[0]}!</span>
                <span class="logout-link" onclick="logout()">Logout</span>
            </div>
        `;
    } else {
        menu.innerHTML = `
            <a href="login.html" class="auth-btn login">LOGIN</a>
            <a href="register.html" class="auth-btn register">JOIN</a>
        `;
    }
}

// Download Form Handler
document.addEventListener('DOMContentLoaded', function () {
    const downloadForm = document.getElementById('downloadForm');
    if (downloadForm) {
        downloadForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const resourceName = document.getElementById('resourceName').textContent;

            alert(`✅ Success! Check your email (${email}) for the download link to "${resourceName}".\n\nWelcome to the DTSK community!`);
            closeModal();
            downloadForm.reset();
        });
    }

    // Close modal on outside click
    document.getElementById('downloadModal').addEventListener('click', function (e) {
        if (e.target === this) {
            closeModal();
        }
    });

    // Initialize content
    renderResources();
    renderMembershipTypes();
    renderMembershipForm();

    if (document.getElementById('loginPageForm')) {
        renderAuthForm('login', 'loginPageForm');
    }

    updateUserMenu();
});

// Membership Form Handler
function handleMembershipSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('memberName').value;
    const email = document.getElementById('memberEmail').value;
    const pass = document.getElementById('memberPass').value;
    const phone = document.getElementById('memberPhone').value;
    const county = document.getElementById('memberCounty').value;
    const type = document.getElementById('memberType').value;
    const comments = document.getElementById('memberComments').value;

    const users = JSON.parse(localStorage.getItem('dtsk_users')) || [];
    if (users.find(u => u.email === email)) {
        alert('❌ This email is already registered. Please login using the LOGIN button in the header.');
        return;
    }

    const newUser = {
        name,
        email,
        pass,
        phone,
        county,
        membershipType: type,
        comments
    };

    users.push(newUser);
    localStorage.setItem('dtsk_users', JSON.stringify(users));

    // Auto login
    currentUser = newUser;
    localStorage.setItem('dtsk_user', JSON.stringify(currentUser));

    alert(`✅ Registration Successful!\n\nThank you for joining DTSK, ${name}!\n\nYou are now logged in. Welcome to the DTSK family! 🤝`);

    // Redirection if on auth page
    if (window.location.pathname.includes('register.html') || window.location.pathname.includes('login.html')) {
        window.location.href = 'index.html';
    }
}

// Search Function
function searchResources() {
    const query = document.getElementById('searchInput').value;
    if (query) {
        alert(`Searching for: "${query}"\n\nIn a live implementation, this would filter resources based on your search.`);
    }
}

// Smooth Scroll Enhancement
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact Form Handler
document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const formData = {
                name: e.target.querySelector('input[type="text"]').value,
                email: e.target.querySelector('input[type="email"]').value,
                subject: e.target.querySelector('select').value,
                message: e.target.querySelector('textarea').value
            };

            alert(`✅ Message Sent Successfully!\\n\\nThank you for contacting DTSK, ${formData.name}!\\n\\nWe'll respond to ${formData.email} within 48 hours.\\n\\nTopic: ${formData.subject}`);

            contactForm.reset();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

// Mobile Dropdown Menu Toggle
document.addEventListener('DOMContentLoaded', function () {
    const dropdownTriggers = document.querySelectorAll('.nav-dropdown-trigger');

    dropdownTriggers.forEach(trigger => {
        trigger.addEventListener('click', function (e) {
            // On mobile, toggle dropdown on click
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parent = this.parentElement;
                const menu = parent.querySelector('.nav-dropdown-menu');

                // Close other dropdowns
                document.querySelectorAll('.nav-dropdown-menu').forEach(m => {
                    if (m !== menu) {
                        m.style.display = 'none';
                    }
                });

                // Toggle current dropdown
                if (menu.style.display === 'block') {
                    menu.style.display = 'none';
                } else {
                    menu.style.display = 'block';
                }
            }
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.nav-dropdown')) {
            document.querySelectorAll('.nav-dropdown-menu').forEach(menu => {
                if (window.innerWidth <= 768) {
                    menu.style.display = 'none';
                }
            });
        }
    });
});


