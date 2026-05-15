const faqData = [
    {
        id: 1,
        category: 'general',
        question: 'What is FAQHub and how does it work?',
        answer: 'FAQHub is an intelligent knowledge management platform designed to help organizations create, organize, and deliver helpful content to their users. Our platform uses advanced search algorithms and AI-powered suggestions to connect people with the answers they need quickly. The system automatically categorizes questions, tracks popular topics, and provides analytics to help you understand what your users are searching for most often.'
    },
    {
        id: 2,
        category: 'billing',
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards including Visa, Mastercard, American Express, and Discover. We also support PayPal, Apple Pay, Google Pay, and bank transfers for annual subscriptions. Enterprise customers can arrange for invoice-based payments with NET 30 terms. All transactions are processed securely through our PCI-compliant payment infrastructure.'
    },
    {
        id: 3,
        category: 'technical',
        question: 'How do I integrate FAQHub with my existing website?',
        answer: 'Integration is straightforward with our flexible embedding options. You can use our JavaScript widget for seamless embedding, our REST API for custom implementations, or our pre-built integrations for popular platforms like WordPress, Shopify, and Salesforce. Our documentation provides step-by-step guides, and our support team is available to assist with complex integrations. Most basic integrations can be completed in under 30 minutes.'
    },
    {
        id: 4,
        category: 'account',
        question: 'How do I reset my password?',
        answer: 'To reset your password, click the "Forgot Password" link on the login page and enter your registered email address. You will receive a secure reset link within 5 minutes. For security purposes, this link expires after 24 hours. If you do not receive the email, check your spam folder or contact support. Enterprise users with SSO enabled should contact their IT administrator for password resets.'
    },
    {
        id: 5,
        category: 'billing',
        question: 'Can I upgrade or downgrade my plan at any time?',
        answer: 'Yes, you can change your subscription plan at any time from your account settings. Upgrades take effect immediately, and you will be charged a prorated amount for the remainder of your billing cycle. Downgrades take effect at the start of your next billing period. All your data and settings are preserved during plan changes, and you will retain access to features from your previous plan until the downgrade takes effect.'
    },
    {
        id: 6,
        category: 'privacy',
        question: 'How is my data protected and stored?',
        answer: 'We take data security seriously. All data is encrypted at rest using AES-256 encryption and in transit using TLS 1.3. We maintain SOC 2 Type II compliance and undergo regular third-party security audits. Data is stored in geographically distributed data centers with automatic backups every 6 hours. You can request data export or deletion at any time through your account settings or by contacting our privacy team.'
    },
    {
        id: 7,
        category: 'technical',
        question: 'Is there an API available for developers?',
        answer: 'Yes, we provide a comprehensive RESTful API with full documentation, SDKs for popular programming languages (Python, JavaScript, Ruby, PHP, Go), and webhook support for real-time integrations. API access is available on Professional and Enterprise plans. Our API supports rate limiting of 1000 requests per minute, with higher limits available for Enterprise customers. We also offer a sandbox environment for testing.'
    },
    {
        id: 8,
        category: 'general',
        question: 'Do you offer a free trial?',
        answer: 'Yes, we offer a 14-day free trial with full access to Professional plan features. No credit card is required to start your trial. At the end of the trial period, you can choose to subscribe to any of our plans or continue with our free tier which includes basic features and up to 50 FAQ articles. Our sales team is also available for personalized demos if you want to explore Enterprise features.'
    },
    {
        id: 9,
        category: 'account',
        question: 'How do I add team members to my account?',
        answer: 'Team management is available on Professional and Enterprise plans. Navigate to Settings then Team Members, then click "Invite Team Member" and enter their email address. You can assign roles including Admin, Editor, or Viewer based on access requirements. Invitees will receive an email with setup instructions. Team limits vary by plan: Professional supports up to 10 members, while Enterprise supports unlimited team members.'
    },
    {
        id: 10,
        category: 'privacy',
        question: 'Are you GDPR and CCPA compliant?',
        answer: 'Yes, we are fully compliant with GDPR, CCPA, and other major data protection regulations. We provide Data Processing Agreements (DPAs) upon request, support data subject access requests, and offer tools for managing consent and data retention. Our privacy center allows users to exercise their rights including access, deletion, and portability. We have dedicated privacy and legal teams that continuously monitor regulatory changes and update our practices accordingly.'
    },
    {
        id: 11,
        category: 'technical',
        question: 'What browsers and devices are supported?',
        answer: 'FAQHub supports all modern browsers including Chrome, Firefox, Safari, Edge, and their mobile equivalents. We recommend keeping your browser updated for the best experience. Our platform is fully responsive and works on desktop, tablet, and mobile devices. We also offer native mobile apps for iOS and Android with offline support and push notifications. Browser extensions are available for Chrome and Firefox for quick access to your knowledge base.'
    },
    {
        id: 12,
        category: 'billing',
        question: 'Do you offer discounts for nonprofits or educational institutions?',
        answer: 'Yes, we offer 50% discount for verified nonprofit organizations and educational institutions. We also have special programs for startups and small businesses. To apply for a discount, submit a request through our website with documentation of your organization status. Our team typically reviews applications within 2-3 business days. Annual prepayment provides an additional 20% discount for all customers regardless of organization type.'
    }
];

const faqContainer = document.getElementById('faqContainer');
const searchInput = document.getElementById('searchInput');
const searchClear = document.getElementById('searchClear');
const resultCounter = document.getElementById('resultCounter');
const categoryPills = document.querySelectorAll('.category-pill');
const multiToggle = document.getElementById('multiToggle');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');
const loadingScreen = document.getElementById('loadingScreen');
const noResults = document.getElementById('noResults');

let allowMultiple = true;
let currentCategory = 'all';
let searchQuery = '';

function createFaqItem(item) {
    const faqItem = document.createElement('div');
    faqItem.className = 'faq-item';
    faqItem.setAttribute('role', 'listitem');
    faqItem.setAttribute('data-id', item.id);
    faqItem.setAttribute('data-category', item.category);

    faqItem.innerHTML = `
        <button class="faq-question" aria-expanded="false" aria-controls="answer-${item.id}">
            <div class="flex items-start gap-4">
                <span class="category-badge ${item.category}">${item.category}</span>
                <span class="text-left">${item.question}</span>
            </div>
            <div class="faq-icon ml-4 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
            </div>
        </button>
        <div class="faq-answer" id="answer-${item.id}" role="region" aria-hidden="true">
            <div class="faq-answer-content">
                ${item.answer}
            </div>
        </div>
    `;

    return faqItem;
}

function renderFaqItems() {
    faqContainer.innerHTML = '';
    faqData.forEach(item => {
        const faqItem = createFaqItem(item);
        faqContainer.appendChild(faqItem);
    });
    attachFaqListeners();
    setTimeout(observeFaqItems, 100);
}

function attachFaqListeners() {
    const questions = document.querySelectorAll('.faq-question');
    questions.forEach(question => {
        question.addEventListener('click', handleQuestionClick);
        question.addEventListener('keydown', handleQuestionKeydown);
    });
}

function handleQuestionClick(e) {
    const faqItem = e.currentTarget.closest('.faq-item');
    toggleFaqItem(faqItem);
}

function handleQuestionKeydown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const faqItem = e.currentTarget.closest('.faq-item');
        toggleFaqItem(faqItem);
    }
}

function toggleFaqItem(faqItem) {
    const isActive = faqItem.classList.contains('active');
    const answer = faqItem.querySelector('.faq-answer');
    const answerContent = answer.querySelector('.faq-answer-content');
    const question = faqItem.querySelector('.faq-question');

    if (!allowMultiple && !isActive) {
        closeAllFaqItems();
    }

    if (isActive) {
        answer.style.maxHeight = '0px';
        faqItem.classList.remove('active');
        question.setAttribute('aria-expanded', 'false');
        answer.setAttribute('aria-hidden', 'true');
    } else {
        const height = answerContent.offsetHeight;
        answer.style.maxHeight = height + 'px';
        faqItem.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
        answer.setAttribute('aria-hidden', 'false');
    }
}

function closeAllFaqItems() {
    const items = document.querySelectorAll('.faq-item.active');
    items.forEach(item => {
        const answer = item.querySelector('.faq-answer');
        const question = item.querySelector('.faq-question');
        answer.style.maxHeight = '0px';
        item.classList.remove('active');
        question.setAttribute('aria-expanded', 'false');
        answer.setAttribute('aria-hidden', 'true');
    });
}

function observeFaqItems() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = Array.from(faqContainer.children).indexOf(entry.target) * 100;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.faq-item').forEach(item => {
        observer.observe(item);
    });
}

function handleSearch(query) {
    searchQuery = query.toLowerCase().trim();
    filterFaqs();
}

function filterFaqs() {
    const items = document.querySelectorAll('.faq-item');
    let visibleCount = 0;

    items.forEach(item => {
        const category = item.getAttribute('data-category');
        const questionText = item.querySelector('.faq-question span:last-child').textContent.toLowerCase();
        const answerText = item.querySelector('.faq-answer-content').textContent.toLowerCase();
        const matchesCategory = currentCategory === 'all' || category === currentCategory;
        const matchesSearch = searchQuery === '' || questionText.includes(searchQuery) || answerText.includes(searchQuery);

        if (matchesCategory && matchesSearch) {
            item.classList.remove('hidden-item');
            visibleCount++;
        } else {
            item.classList.add('hidden-item');
        }
    });

    updateResultCounter(visibleCount);
    noResults.classList.toggle('hidden', visibleCount !== 0);
}

function updateResultCounter(count) {
    resultCounter.innerHTML = `Showing <span class="count">${count}</span> of ${faqData.length} questions`;
}

function handleCategoryClick(e) {
    const category = e.currentTarget.getAttribute('data-category');
    categoryPills.forEach(pill => pill.classList.remove('active'));
    e.currentTarget.classList.add('active');
    currentCategory = category;
    filterFaqs();
}

function handleMultiToggle() {
    allowMultiple = !allowMultiple;
    multiToggle.classList.toggle('active', allowMultiple);
    multiToggle.setAttribute('aria-checked', allowMultiple);

    if (!allowMultiple) {
        const activeItems = document.querySelectorAll('.faq-item.active');
        activeItems.forEach((item, index) => {
            if (index > 0) {
                toggleFaqItem(item);
            }
        });
    }
}

function handleThemeToggle() {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.classList.add('dark');
    }
}

function handleScroll() {
    backToTop.classList.toggle('visible', window.scrollY > 500);
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function hideLoadingScreen() {
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 800);
}

searchInput.addEventListener('input', (e) => {
    const query = e.target.value;
    searchClear.classList.toggle('visible', query.length > 0);
    handleSearch(query);
});

searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchClear.classList.remove('visible');
    handleSearch('');
    searchInput.focus();
});

categoryPills.forEach(pill => {
    pill.addEventListener('click', handleCategoryClick);
});

multiToggle.addEventListener('click', handleMultiToggle);
themeToggle.addEventListener('click', handleThemeToggle);
backToTop.addEventListener('click', scrollToTop);
window.addEventListener('scroll', handleScroll);

window.addEventListener('resize', () => {
    const activeItems = document.querySelectorAll('.faq-item.active');
    activeItems.forEach(item => {
        const answer = item.querySelector('.faq-answer');
        const answerContent = answer.querySelector('.faq-answer-content');
        answer.style.maxHeight = answerContent.offsetHeight + 'px';
    });
});

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderFaqItems();
    hideLoadingScreen();
});
