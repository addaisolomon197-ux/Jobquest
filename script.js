// Load and display jobs (combined with posted jobs)
let jobs = [];

// Load posted jobs from localStorage
function loadPostedJobs() {
    const postedJobs = JSON.parse(localStorage.getItem('postedJobs')) || [];
    return postedJobs;
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Load posted jobs and combine with sample jobs
    const postedJobs = loadPostedJobs();
    jobs = [...postedJobs, ...[
        {
            id: 1,
            title: "Senior Software Engineer",
            company: "TechCorp Inc.",
            location: "San Francisco, CA",
            salary: "$120k - $150k",
            type: "fulltime",
            description: "Join our team to build amazing products using modern technologies."
        },
        {
            id: 2,
            title: "UX Designer",
            company: "DesignHub",
            location: "Remote",
            salary: "$90k - $110k",
            type: "remote",
            description: "Create beautiful user experiences for millions of users worldwide."
        }
    ]];
    
    displayJobs('all');
    setupSmoothScrolling();
    setupFormHandlers();
});

// Display jobs based on filter
function displayJobs(filter = 'all') {
    const jobsGrid = document.getElementById('jobsGrid');
    const filteredJobs = filter === 'all' ? jobs : jobs.filter(job => job.type === filter);
    
    jobsGrid.innerHTML = '';
    
    filteredJobs.forEach(job => {
        const jobCard = createJobCard(job);
        jobsGrid.appendChild(jobCard);
    });
}

// Create job card element
function createJobCard(job) {
    const card = document.createElement('div');
    card.className = 'job-card';
    card.innerHTML = `
        <h3>${job.title}</h3>
        <p class="company">${job.company}</p>
        <p class="location"><i class="fas fa-map-marker-alt"></i> ${job.location}</p>
        <p class="salary"><i class="fas fa-dollar-sign"></i> ${job.salary}</p>
        <p class="description">${job.description}</p>
        <button class="btn-apply" onclick="applyJob(${job.id})">Apply Now</button>
         <li><a href="login.html" class="nav-link">Apply now</a></li>
                 
    `;
    return card;
}

// Filter jobs
function filterJobs(type) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    displayJobs(type);
}

// Search jobs
function searchJobs() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const locationTerm = document.getElementById('locationInput').value.toLowerCase();
    
    // Show loading state
    const jobsGrid = document.getElementById('jobsGrid');
    jobsGrid.innerHTML = '<div class="loading">Searching jobs...</div>';
    
    // Simulate search delay for better UX
    setTimeout(() => {
        const filteredJobs = jobs.filter(job => {
            const matchesSearch = job.title.toLowerCase().includes(searchTerm) || 
                                job.company.toLowerCase().includes(searchTerm) ||
                                job.description.toLowerCase().includes(searchTerm);
            const matchesLocation = job.location.toLowerCase().includes(locationTerm);
            return matchesSearch && matchesLocation;
        });
        
        displaySearchResults(filteredJobs, searchTerm, locationTerm);
    }, 500);
}

// Display search results with enhanced UI
function displaySearchResults(filteredJobs, searchTerm, locationTerm) {
    const jobsGrid = document.getElementById('jobsGrid');
    jobsGrid.innerHTML = '';
    
    // Create search results header
    const resultsHeader = document.createElement('div');
    resultsHeader.className = 'search-results-header';
    resultsHeader.innerHTML = `
        <h3>Search Results for "${searchTerm}" ${locationTerm ? `in ${locationTerm}` : ''}</h3>
        <p>${filteredJobs.length} job${filteredJobs.length !== 1 ? 's' : ''} found</p>
    `;
    
    if (filteredJobs.length === 0) {
        jobsGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No jobs found</h3>
                <p>No jobs match your search criteria "${searchTerm}" ${locationTerm ? `in ${locationTerm}` : ''}</p>
                <button onclick="clearSearch()" class="btn-clear">Clear Search</button>
            </div>
        `;
    } else {
        jobsGrid.appendChild(resultsHeader);
        filteredJobs.forEach(job => {
            const jobCard = createJobCard(job);
            jobsGrid.appendChild(jobCard);
        });
    }
}

// Clear search and show all jobs
function clearSearch() {
    document.getElementById('searchInput').value = '';
    document.getElementById('locationInput').value = '';
    displayJobs('all');
}

// Apply for job
function applyJob(jobId) {
    const job = jobs.find(j => j.id === jobId);
    if (job) {
        // Redirect to apply.html with job details as URL parameters
        const params = new URLSearchParams({
            jobId: job.id,
            title: encodeURIComponent(job.title),
            company: encodeURIComponent(job.company)
        });
        window.location.href = `Apply.html?${params.toString()}`;
    }
}

// Modal functions
function openModal(type) {
    document.getElementById(`${type}Modal`).style.display = 'block';
}

function closeModal(type) {
    document.getElementById(`${type}Modal`).style.display = 'none';
}

function switchModal(type) {
    closeModal(type === 'login' ? 'register' : 'login');
    openModal(type);
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Smooth scrolling
function setupSmoothScrolling() {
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
}

// User management system
const userStorage = {
    // Initialize with some sample users
    init: function() {
        if (!localStorage.getItem('registeredUsers')) {
            const sampleUsers = [
                { email: 'demo@jobquest.com', password: 'demo123', name: 'Demo User', role: 'jobseeker' },
                { email: 'employer@jobquest.com', password: 'employer123', name: 'Demo Employer', role: 'employer' }
            ];
            localStorage.setItem('registeredUsers', JSON.stringify(sampleUsers));
        }
    },

    // Register new user
    register: function(userData) {
        const users = this.getAllUsers();
        const existingUser = users.find(u => u.email === userData.email);
        
        if (existingUser) {
            return { success: false, message: 'Email already registered!' };
        }
        
        users.push(userData);
        localStorage.setItem('registeredUsers', JSON.stringify(users));
        return { success: true, message: 'Registration successful!' };
    },

    // Login user
    login: function(email, password) {
        const users = this.getAllUsers();
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            return { success: true, user: user, message: 'Login successful!' };
        }
        
        const isRegistered = users.some(u => u.email === email);
        if (isRegistered) {
            return { success: false, message: 'Invalid password!' };
        } else {
            return { success: false, message: 'Email not registered. Please create an account.' };
        }
    },

    // Get all users
    getAllUsers: function() {
        return JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    },

    // Get current user
    getCurrentUser: function() {
        return JSON.parse(localStorage.getItem('currentUser') || 'null');
    },

    // Logout user
    logout: function() {
        localStorage.removeItem('currentUser');
    }
};

// Initialize user storage
userStorage.init();

// Form handlers
function setupFormHandlers() {
    // Login form
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelector('input[type="password"]').value;
        
        const result = userStorage.login(email, password);
        
        if (result.success) {
            showLoginMessage(result.message, 'success');
            updateUIForLoggedInUser(result.user);
            setTimeout(() => {
                closeModal('login');
            }, 1500);
        } else {
            showLoginMessage(result.message, 'error');
            if (result.message.includes('not registered')) {
                showRegistrationPrompt();
            }
        }
    });

    // Register form
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const userData = {
            name: this.querySelector('input[type="text"]').value,
            email: this.querySelector('input[type="email"]').value,
            password: this.querySelector('input[type="password"]').value,
            role: this.querySelector('select').value
        };
        
        const result = userStorage.register(userData);
        showRegistrationMessage(result.message, result.success ? 'success' : 'error');
        
        if (result.success) {
            setTimeout(() => {
                closeModal('register');
                openModal('login');
            }, 1500);
        }
    });

    // Contact form
    document.querySelector('.contact-form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
}

// Show login messages
function showLoginMessage(message, type) {
    const loginModal = document.getElementById('loginModal');
    let messageDiv = loginModal.querySelector('.login-message');
    
    if (!messageDiv) {
        messageDiv = document.createElement('div');
        messageDiv.className = 'login-message';
        loginModal.querySelector('.modal-content').appendChild(messageDiv);
    }
    
    messageDiv.textContent = message;
    messageDiv.className = `login-message ${type}`;
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        if (messageDiv) messageDiv.remove();
    }, 3000);
}

// Show registration messages
function showRegistrationMessage(message, type) {
    const registerModal = document.getElementById('registerModal');
    let messageDiv = registerModal.querySelector('.registration-message');
    
    if (!messageDiv) {
        messageDiv = document.createElement('div');
        messageDiv.className = 'registration-message';
        registerModal.querySelector('.modal-content').appendChild(messageDiv);
    }
    
    messageDiv.textContent = message;
    messageDiv.className = `registration-message ${type}`;
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        if (messageDiv) messageDiv.remove();
    }, 3000);
}

// Show registration prompt
function showRegistrationPrompt() {
    const loginModal = document.getElementById('loginModal');
    let promptDiv = loginModal.querySelector('.registration-prompt');
    
    if (!promptDiv) {
        promptDiv = document.createElement('div');
        promptDiv.className = 'registration-prompt';
        promptDiv.innerHTML = `
            <p>Don't have an account? <a href="#" onclick="closeModal('login'); openModal('register'); return false;">Register here</a></p>
        `;
        loginModal.querySelector('.modal-content').appendChild(promptDiv);
    }
}

// Update UI for logged in user
function updateUIForLoggedInUser(user) {
    const navButtons = document.querySelector('.nav-buttons');
    const navMenu = document.querySelector('.nav-menu');
    
    // Update nav buttons
    navButtons.innerHTML = `
        <span class="welcome-text">Welcome, ${user.name}!</span>
        <button class="btn-logout" onclick="logoutUser()">Logout</button>
    `;
    
    // Update nav menu
    const applyNowLink = navMenu.querySelector('a[href="login.html"]');
    if (applyNowLink) {
        applyNowLink.textContent = 'My Dashboard';
        applyNowLink.href = '#';
        applyNowLink.onclick = () => alert(`Welcome to your dashboard, ${user.name}!`);
    }
}

// Logout user
function logoutUser() {
    userStorage.logout();
    location.reload(); // Reload to reset UI
}

// Check login status on page load
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = userStorage.getCurrentUser();
    if (currentUser) {
        updateUIForLoggedInUser(currentUser);
    }
    
    // Handle standalone login form
    const standaloneLoginForm = document.getElementById('standaloneLoginForm');
    if (standaloneLoginForm) {
        standaloneLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('#email').value;
            const password = this.querySelector('#password').value;
            
            const result = userStorage.login(email, password);
            const loginStatus = document.getElementById('loginStatus');
            
            if (result.success) {
                loginStatus.innerHTML = `<div class="success-message">${result.message}</div>`;
                loginStatus.style.color = 'green';
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                loginStatus.innerHTML = `<div class="error-message">${result.message}</div>`;
                loginStatus.style.color = 'red';
                
                if (result.message.includes('not registered')) {
                    loginStatus.innerHTML += '<br><a href="index.html" onclick="openModal(\'register\'); return false;" style="color: #667eea;">Register for a new account</a>';
                }
            }
        });
    }
});

// Add some animation on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.95) 0%, rgba(118, 75, 162, 0.95) 100%)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
});

// Add loading animation
function showLoading() {
    const jobsGrid = document.getElementById('jobsGrid');
    jobsGrid.innerHTML = '<div class="loading">Loading jobs...</div>';
}

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animation to job cards
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    // Observe all job cards
    setTimeout(() => {
        document.querySelectorAll('.job-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }, 100);
});
