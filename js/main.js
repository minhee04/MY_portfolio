// 1. DOM 요소 가져오기

const root = document.documentElement;
const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('a[href^="#"]');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const revealSections = document.querySelectorAll('.reveal');
const form = document.querySelector('.contact-form');
const successMessage = document.querySelector('.success-message');
const projectList = document.querySelector('.project-list');
const projectFilters = document.querySelector('.project-filters');

// 2. 햄버거 메뉴

hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');

    hamburger.setAttribute('aria-expanded', isOpen);
});

// 3. 부드러운 스크롤

navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        const targetId = link.getAttribute('href');
        const target = document.querySelector(targetId);

        target.scrollIntoView({
            behavior: 'smooth'
        });

        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

// 4. 스크롤 이벤트

const SCROLL_TOP_POINT = 300;
const NAV_CHANGE_POINT = 60;

const updateScroll = () => {
    const y = window.scrollY;

    scrollTopBtn.classList.toggle(
        'show', y >= SCROLL_TOP_POINT
    );

    header.classList.toggle(
        'scrolled', y >= NAV_CHANGE_POINT
    );
};

window.addEventListener('scroll', updateScroll);
updateScroll();

// 맨 위로 이동

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// 5. 스크롤 애니메이션

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

revealSections.forEach((section) => {
    observer.observe(section);
});

// 6. 다크 모드

const systemTheme = window.matchMedia(
    '(prefers-color-scheme: dark)'
);

let theme = localStorage.getItem('theme')
    || (systemTheme.matches ? 'dark' : 'light');

const renderTheme = () => {
    root.dataset.theme = theme;

    themeToggle.textContent =
        theme === 'dark' ? '라이트 모드' : '다크 모드';
};

renderTheme();

themeToggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';

    localStorage.setItem('theme', theme);

    renderTheme();
});

systemTheme.addEventListener('change', (event) => {
    if (localStorage.getItem('theme') === null) {
        theme = event.matches ? 'dark' : 'light';
        renderTheme();
    }
});

// 7. 폼 유효성 검사

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const rules = {
    name: (value) => {
        return value.trim() === ''
            ? '이름을 입력해 주세요.'
            : '';
    },

    email: (value) => {
        if (value.trim() === '') {
            return '이메일을 입력해 주세요.';
        }

        if (!EMAIL_PATTERN.test(value.trim())) {
            return '이메일 형식이 올바르지 않습니다.';
        }

        return '';
    },

    message: (value) => {
        return value.trim() === ''
            ? '메시지를 입력해 주세요.'
            : '';
    }
};

const checkField = (input) => {
    const errorText = rules[input.name](input.value);

    const group = input.closest('.form-group');

    group.querySelector('.error-message').textContent = errorText;

    group.classList.toggle('invalid', errorText !== '');

    return errorText === '';
};

// 입력할 때마다 검사

form.addEventListener('input', (event) => {
    checkField(event.target);
    successMessage.textContent = '';
});

// 폼 제출 및 이메일 전송

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const { name, email, message } = form.elements;

    const results = [name, email, message].map(checkField);

    if (!results.every((ok) => ok)) {
        return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');

    if (submitBtn.disabled) return;

    submitBtn.disabled = true;
    submitBtn.textContent = '전송 중...';
    successMessage.textContent = '';

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`전송 실패: ${response.status}`);
        }

        successMessage.textContent =
            `${name.value.trim()}님, 문의가 정상적으로 전송되었습니다.`;

        form.reset();

    } catch (error) {
        console.error(error);

        successMessage.textContent =
            '메시지 전송에 실패했습니다. 다시 시도해 주세요.';

    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = '보내기';
    }
});

// 8. GitHub API 연동

const GITHUB_USER = 'minhee04';

let projectState = {
    status: 'loading',
    repos: [],
    filter: 'all'
};

const setProjectState = (newState) => {
    projectState = {
        ...projectState,
        ...newState
    };

    renderProjects();
};

const escapeHTML = (value) => {
    const characters = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    };

    return String(value).replace(/[&<>"']/g,
        (char) => characters[char]
    );
};

const createCard = ({
    name,
    description,
    language,
    html_url,
    stargazers_count
}) => `
    <article class="card">
        <h3>${escapeHTML(name)}</h3>
        <p>${escapeHTML(description ?? '프로젝트 설명이 없습니다.')}</p>
        <span class="card-lang">
            ${escapeHTML(language ?? '기타')}
        </span>
        <p>⭐ ${stargazers_count}</p>
        <a href="${escapeHTML(html_url)}"
           target="_blank"
           rel="noopener noreferrer">
            GitHub에서 보기 →
        </a>
    </article>
`;

const renderFilters = () => {
    const { status, repos, filter } = projectState;

    if (status !== 'success') {
        projectFilters.innerHTML = '';
        return;
    }

    const languages = [
        ...new Set(repos.map((repo) => repo.language ?? '기타'))
    ];

    const options = ['all', ...languages];

    projectFilters.innerHTML = options.map((lang) => `
        <button type="button"
                class="filter-btn ${filter === lang ? 'active' : ''}"
                data-filter="${escapeHTML(lang)}"
                aria-pressed="${filter === lang}">
            ${lang === 'all' ? '전체' : escapeHTML(lang)}
        </button>
    `).join('');
};

const renderProjects = () => {
    const { status, repos, filter } = projectState;

    renderFilters();

    if (status === 'loading') {
        projectList.innerHTML = `
            <div class="status">
                <div class="spinner"></div>
                <p>프로젝트를 불러오는 중...</p>
            </div>
        `;
    } else if (status === 'error') {
        projectList.innerHTML = `
            <div class="status">
                <p>프로젝트를 불러올 수 없습니다.</p>
                <button type="button" class="btn retry-btn">
                    다시 시도
                </button>
            </div>
        `;
    } else if (status === 'empty') {
        projectList.innerHTML = `
            <p class="status">
                표시할 프로젝트가 없습니다.
            </p>
        `;
    } else {
        // filter: 현재 선택한 프로그래밍 언어에 맞는 프로젝트 선택
        const filteredRepos = filter === 'all'
            ? repos
            : repos.filter((repo) =>
                (repo.language ?? '기타') === filter
            );
            
        // map: 선택된 저장소 데이터를 HTML 카드로 변환
        // join: 카드들을 하나의 문자열로 결합하여 DOM에 렌더링
        projectList.innerHTML =
            filteredRepos.length === 0
                ? '<p class="status">표시할 프로젝트가 없습니다.</p>'
                : filteredRepos.map(createCard).join('');
    }
};

const fetchProjects = async () => {
    setProjectState({
        status: 'loading',
        repos: []
    });

    try {
        const url =
            `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`요청 실패: ${response.status}`);
        }

        const data = await response.json();
        
        // filter: fork가 아닌 저장소만 가져오기
        const repos = data.filter((repo) => !repo.fork);

        setProjectState({
            status: repos.length === 0 ? 'empty' : 'success',
            repos
        });

    } catch (error) {
        console.error(error);

        setProjectState({
            status: 'error',
            repos: []
        });
    }
};

projectList.addEventListener('click', (event) => {
    if (event.target.closest('.retry-btn')) {
        fetchProjects();
    }
});

projectFilters.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');

    if (!button) return;

    setProjectState({
        filter: button.dataset.filter
    });
});

// 웹페이지가 열리면 API 호출
fetchProjects();

// Bonus: Hero 타이핑 효과

const heroTitle = document.querySelector('.hero h1');
const heroText = heroTitle.textContent.trim();

let typingIndex = 0;

const typeHero = () => {
    heroTitle.textContent = heroText.slice(0, typingIndex);

    typingIndex++;

    if (typingIndex <= heroText.length) {
        setTimeout(typeHero, 100);
    } else {
        heroTitle.classList.remove('typing');
    }
};

heroTitle.classList.add('typing');
typeHero();