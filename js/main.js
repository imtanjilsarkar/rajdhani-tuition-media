/* ============================================
   RAJDHANI TUITION MEDIA - MAIN JAVASCRIPT
   All interactions, forms, and Google Sheets integration
   Soft Red Theme | Eye-Friendly | Modern Design
   ============================================ */

// ============================================
// GOOGLE SHEETS CONFIGURATION
// Will be updated when you provide Apps Script URL
// ============================================

const GOOGLE_SCRIPT_URL = "#"; // Replace with your Apps Script URL when ready
const WHATSAPP_NUMBER = "8801748914228";
const ADMIN_PASSWORD = "rajdhani2024";

// ============================================
// DOM Elements
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100,
            disable: window.innerWidth < 768 ? true : false
        });
    }

    // Initialize Swiper if exists
    if (typeof Swiper !== 'undefined' && document.querySelector('.mySwiper')) {
        new Swiper(".mySwiper", {
            slidesPerView: 1,
            spaceBetween: 30,
            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },
            breakpoints: {
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            },
            autoplay: {
                delay: 4000,
                disableOnInteraction: false
            }
        });
    }

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // Setup back to top button
    setupBackToTop();
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================

function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active-mobile');
    }
}

// ============================================
// MODAL FUNCTIONS
// ============================================

function openModal(type) {
    if (type === 'tutor') {
        const modal = document.getElementById('tutorModal');
        if (modal) modal.style.display = 'flex';
    } else if (type === 'student') {
        const modal = document.getElementById('studentModal');
        if (modal) modal.style.display = 'flex';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList && event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// ============================================
// TUTOR REGISTRATION FORM
// ============================================

const tutorForm = document.getElementById('tutorForm');
if (tutorForm) {
    tutorForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';

        const formData = {
            type: 'tutor',
            name: document.getElementById('tutorName')?.value || '',
            phone: document.getElementById('tutorPhone')?.value || '',
            highSchool: document.getElementById('tutorHighSchool')?.value || '',
            college: document.getElementById('tutorCollege')?.value || '',
            university: document.getElementById('tutorUniversity')?.value || '',
            area: document.getElementById('tutorArea')?.value || '',
            subjects: document.getElementById('tutorSubjects')?.value || '',
            timestamp: new Date().toLocaleString('en-BD', { timeZone: 'Asia/Dhaka' })
        };

        // Store in localStorage for demo (will be replaced with Google Script)
        let tutors = JSON.parse(localStorage.getItem('rajdhani_tutors') || '[]');
        tutors.push(formData);
        localStorage.setItem('rajdhani_tutors', JSON.stringify(tutors));

        alert('✅ Registration Successful!\n\nWelcome to Rajdhani Tuition Media! We will contact you on WhatsApp within 24 hours with tuition opportunities in your area.');
        
        closeModal('tutorModal');
        tutorForm.reset();
        
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    });
}

// ============================================
// STUDENT REGISTRATION FORM
// ============================================

const studentForm = document.getElementById('studentForm');
if (studentForm) {
    studentForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';

        const formData = {
            type: 'student',
            name: document.getElementById('studentName')?.value || '',
            phone: document.getElementById('studentPhone')?.value || '',
            area: document.getElementById('studentArea')?.value || '',
            className: document.getElementById('studentClass')?.value || '',
            subject: document.getElementById('studentSubject')?.value || '',
            gender: document.getElementById('studentGender')?.value || 'Any',
            salary: document.getElementById('studentSalary')?.value || '',
            timestamp: new Date().toLocaleString('en-BD', { timeZone: 'Asia/Dhaka' })
        };

        // Store in localStorage for demo
        let students = JSON.parse(localStorage.getItem('rajdhani_students') || '[]');
        students.push(formData);
        localStorage.setItem('rajdhani_students', JSON.stringify(students));

        alert('✅ Tuition demand submitted!\n\nWe will find the best tutor for you and contact you on WhatsApp within 24 hours. Thank you for choosing Rajdhani Tuition Media!');
        
        closeModal('studentModal');
        studentForm.reset();
        
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    });
}

// ============================================
// CONTACT FORM
// ============================================

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

        const formData = {
            type: 'contact',
            name: document.getElementById('contactName')?.value || '',
            email: document.getElementById('contactEmail')?.value || '',
            phone: document.getElementById('contactPhone')?.value || '',
            message: document.getElementById('contactMessage')?.value || '',
            timestamp: new Date().toLocaleString('en-BD', { timeZone: 'Asia/Dhaka' })
        };

        // Store in localStorage
        let messages = JSON.parse(localStorage.getItem('rajdhani_contacts') || '[]');
        messages.push(formData);
        localStorage.setItem('rajdhani_contacts', JSON.stringify(messages));

        // Show success message
        const successMsg = document.getElementById('successMessage');
        if (successMsg) {
            successMsg.classList.add('show');
            setTimeout(() => {
                successMsg.classList.remove('show');
            }, 5000);
        } else {
            alert('✅ Thank you! Your message has been sent. We will get back to you within 24 hours.');
        }
        
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    });
}

// ============================================
// TUITION PAGE FUNCTIONS
// ============================================

// Global variables for tuition flow
let currentPost = null;
let currentApplicant = { name: "", phone: "" };

function openApplyModal(post) {
    currentPost = post;
    const modal = document.getElementById('applyModal');
    const modalTitle = document.getElementById('modalPostTitle');
    const modalDetails = document.getElementById('modalPostDetails');
    
    if (modalTitle) modalTitle.textContent = (post.subjects || 'N/A') + ' — ' + (post.className || post.classLevel || '');
    if (modalDetails) modalDetails.textContent = '📍 ' + (post.area || 'Dhaka') + ' · 💰 ' + (post.salaryRange || 'Negotiable');
    
    if (modal) modal.classList.add('open');
}

function closeApplyModal() {
    const modal = document.getElementById('applyModal');
    if (modal) modal.classList.remove('open');
    
    // Reset form
    const nameInput = document.getElementById('applicantName');
    const phoneInput = document.getElementById('applicantPhone');
    const uniInput = document.getElementById('applicantUniversity');
    const transactionInput = document.getElementById('transactionId');
    
    if (nameInput) nameInput.value = '';
    if (phoneInput) phoneInput.value = '';
    if (uniInput) uniInput.value = '';
    if (transactionInput) transactionInput.value = '';
    
    currentPost = null;
    currentApplicant = { name: "", phone: "" };
}

function selectPlan(plan) {
    currentApplicant.plan = plan;
    const proPaymentInfo = document.getElementById('proPaymentInfo');
    const planBasic = document.getElementById('planBasic');
    const planPro = document.getElementById('planPro');
    
    if (plan === 'pro') {
        if (proPaymentInfo) proPaymentInfo.style.display = 'block';
        if (planBasic) planBasic.classList.remove('selected');
        if (planPro) planPro.classList.add('selected');
    } else {
        if (proPaymentInfo) proPaymentInfo.style.display = 'none';
        if (planBasic) planBasic.classList.add('selected');
        if (planPro) planPro.classList.remove('selected');
    }
}

function submitApplication() {
    const name = document.getElementById('applicantName')?.value.trim();
    const phone = document.getElementById('applicantPhone')?.value.trim();
    const uni = document.getElementById('applicantUniversity')?.value.trim();
    const transactionId = document.getElementById('transactionId')?.value.trim();
    
    if (!name || !phone) {
        alert('Please fill your name and phone number.');
        return;
    }
    
    if (currentApplicant.plan === 'pro' && !transactionId) {
        alert('Please enter your bKash transaction ID.');
        return;
    }
    
    const applicationData = {
        type: currentApplicant.plan === 'pro' ? 'pro_applicant' : 'basic_applicant',
        postId: currentPost?.id,
        postDetails: `${currentPost?.subjects || ''} - ${currentPost?.className || currentPost?.classLevel || ''} - ${currentPost?.area || ''}`,
        name: name,
        phone: phone,
        university: uni,
        plan: currentApplicant.plan === 'pro' ? 'Pro (50 TK)' : 'Basic (Free)',
        transactionId: transactionId || '',
        timestamp: new Date().toLocaleString('en-BD', { timeZone: 'Asia/Dhaka' })
    };
    
    // Store in localStorage
    let applications = JSON.parse(localStorage.getItem('rajdhani_applications') || '[]');
    applications.push(applicationData);
    localStorage.setItem('rajdhani_applications', JSON.stringify(applications));
    
    closeApplyModal();
    
    if (currentApplicant.plan === 'pro') {
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi! I applied for Pro plan: ${applicationData.postDetails}. Name: ${name}, Phone: ${phone}, TxID: ${transactionId}`)}`, '_blank');
        alert('✅ Pro application submitted!\n\nWe will verify your payment and send your CV as priority to the guardian within 24 hours.');
    } else {
        alert(`✅ Application submitted!\n\nYour CV has been registered for:\n${applicationData.postDetails}\n\nWe will contact you on ${phone} if shortlisted.`);
    }
}

function openShareModal(post) {
    const postUrl = `${window.location.origin}${window.location.pathname}?id=${post.id}`;
    const shareLinkText = document.getElementById('shareLinkText');
    const facebookShare = document.getElementById('facebookShare');
    const whatsappShare = document.getElementById('whatsappShare');
    
    const encodedUrl = encodeURIComponent(postUrl);
    const shareText = encodeURIComponent(`📚 Tuition Available!\nSubject: ${post.subjects}\nClass: ${post.className || post.classLevel}\nArea: ${post.area}\nSalary: ${post.salaryRange}\n\nApply here:`);
    
    if (shareLinkText) shareLinkText.textContent = postUrl;
    if (facebookShare) facebookShare.href = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    if (whatsappShare) whatsappShare.href = `https://wa.me/?text=${shareText} ${encodedUrl}`;
    
    const modal = document.getElementById('shareModal');
    if (modal) modal.classList.add('open');
}

function closeShareModal() {
    const modal = document.getElementById('shareModal');
    if (modal) modal.classList.remove('open');
}

function copyShareLink() {
    const linkText = document.getElementById('shareLinkText')?.textContent;
    if (linkText) {
        navigator.clipboard.writeText(linkText);
        alert('✅ Link copied! Share it anywhere.');
    }
}

// ============================================
// PASSWORD PROTECTED POST TUITION
// ============================================

function openPasswordModal() {
    const modal = document.getElementById('passwordModal');
    if (modal) modal.classList.add('open');
}

function closePasswordModal() {
    const modal = document.getElementById('passwordModal');
    if (modal) modal.classList.remove('open');
    
    const passwordInput = document.getElementById('adminPassword');
    const errorDiv = document.getElementById('passwordError');
    
    if (passwordInput) passwordInput.value = '';
    if (errorDiv) errorDiv.style.display = 'none';
}

function verifyPassword() {
    const password = document.getElementById('adminPassword')?.value;
    const errorDiv = document.getElementById('passwordError');
    
    if (password === ADMIN_PASSWORD) {
        closePasswordModal();
        // Open Google Form for posting tuition (will be updated when you provide the link)
        alert('Admin access granted!\n\nPost tuition feature will be available soon. For now, please contact us directly to post a tuition.');
        // window.open('https://forms.gle/YOUR_FORM_LINK', '_blank');
    } else {
        if (errorDiv) errorDiv.style.display = 'block';
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Back to top button functionality
function setupBackToTop() {
    // Create back to top button if not exists
    let backToTop = document.getElementById('backToTop');
    if (!backToTop) {
        backToTop = document.createElement('button');
        backToTop.id = 'backToTop';
        backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
        backToTop.style.cssText = `
            position: fixed;
            bottom: 80px;
            right: 20px;
            width: 45px;
            height: 45px;
            background: #D84315;
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: none;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            z-index: 998;
            box-shadow: 0 4px 12px rgba(216, 67, 21, 0.3);
            transition: all 0.3s;
        `;
        backToTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
        document.body.appendChild(backToTop);
    }
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    });
}

// Form validation helper
function validatePhone(phone) {
    const bdPhoneRegex = /^(01[3-9]\d{8})$/;
    return bdPhoneRegex.test(phone);
}

function showToast(message, type = 'success') {
    // Simple alert fallback
    alert(message);
}

// Export functions for global use
window.openModal = openModal;
window.closeModal = closeModal;
window.toggleMobileMenu = toggleMobileMenu;
window.scrollToSection = scrollToSection;
window.openApplyModal = openApplyModal;
window.closeApplyModal = closeApplyModal;
window.selectPlan = selectPlan;
window.submitApplication = submitApplication;
window.openShareModal = openShareModal;
window.closeShareModal = closeShareModal;
window.copyShareLink = copyShareLink;
window.openPasswordModal = openPasswordModal;
window.closePasswordModal = closePasswordModal;
window.verifyPassword = verifyPassword;

console.log('✅ Rajdhani Tuition Media JS loaded successfully!');
console.log('📱 WhatsApp Number:', WHATSAPP_NUMBER);
console.log('🔐 Admin password protected');