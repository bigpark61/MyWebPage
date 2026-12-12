/* =========================================================
   MyWebPage - main.js
   패턴: 이벤트 → 상태 변경 → 화면 업데이트(render)
   ========================================================= */

/* ---------------------------------------------------------
   0. 설정값 (README에 명시)
   --------------------------------------------------------- */
const SCROLL_TOP_THRESHOLD = 300; // 스크롤 탑 버튼이 나타나는 위치(px)
const NAV_SCROLL_THRESHOLD = 60;  // 네비게이션 배경이 바뀌는 위치(px)
const REVEAL_THRESHOLD = 0.2;     // 섹션이 20% 보이면 애니메이션 시작
const THEME_KEY = 'theme';        // localStorage 저장 키

/* ---------------------------------------------------------
   1. DOM 요소 선택
   --------------------------------------------------------- */
const root = document.documentElement; // <html>
const header = document.querySelector('.header');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link, .nav-logo, .hero-buttons a');
const hamburger = document.querySelector('.hamburger');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const sections = document.querySelectorAll('main section:not(#hero)');

/* ---------------------------------------------------------
   2. 상태(state)
   --------------------------------------------------------- */
const getInitialTheme = () => {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) return saved;
  // 보너스: 저장값이 없으면 시스템 설정(prefers-color-scheme) 따르기
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
};

const state = {
  theme: getInitialTheme(), // 'light' | 'dark'
  isMenuOpen: false,        // 모바일 메뉴 열림 여부
};

/* ---------------------------------------------------------
   3. 렌더 함수: 상태 → 화면
   --------------------------------------------------------- */

// 흐름 1) 테마 상태 → 전체 화면 스타일
const renderTheme = () => {
  const { theme } = state; // 구조분해 할당
  root.dataset.theme = theme; // <html data-theme="dark">
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
};

// 메뉴 상태 → 메뉴/햄버거 표시
const renderMenu = () => {
  const { isMenuOpen } = state;
  navMenu.classList.toggle('active', isMenuOpen);
  hamburger.classList.toggle('active', isMenuOpen);
  hamburger.setAttribute('aria-expanded', String(isMenuOpen));
  hamburger.setAttribute('aria-label', isMenuOpen ? '메뉴 닫기' : '메뉴 열기');
};

/* ---------------------------------------------------------
   4. 상태 변경 함수
   --------------------------------------------------------- */
const setTheme = (newTheme) => {
  state.theme = newTheme;
  localStorage.setItem(THEME_KEY, newTheme); // 새로고침 후에도 유지
  renderTheme();
};

const setMenuOpen = (isOpen) => {
  state.isMenuOpen = isOpen;
  renderMenu();
};

/* ---------------------------------------------------------
   5. 이벤트 연결
   --------------------------------------------------------- */

// a. 햄버거 메뉴 토글
hamburger.addEventListener('click', () => {
  setMenuOpen(!state.isMenuOpen);
});

// b. 부드러운 스크롤 (+ 모바일에서 링크 클릭 시 메뉴 닫기)
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href'); // 예: '#about'
    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault(); // 기본 앵커 점프 막기
    target.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  });
});

// c. 스크롤 탑 버튼 클릭
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// c + d. 스크롤 위치에 따라 버튼 표시 / 네비 배경 변경
const handleScroll = () => {
  const { scrollY } = window;

  // 스크롤 탑 버튼: add / remove 를 명시적으로 사용
  if (scrollY > SCROLL_TOP_THRESHOLD) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }

  // 네비게이션 배경: toggle(클래스, 조건) — 조건이 true면 추가, false면 제거
  header.classList.toggle('scrolled', scrollY > NAV_SCROLL_THRESHOLD);
};
window.addEventListener('scroll', handleScroll);

// e. 다크 모드 토글
themeToggle.addEventListener('click', () => {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');
});

// 화면이 768px 이상으로 커지면 열려 있던 모바일 메뉴 상태 초기화
window.addEventListener('resize', () => {
  if (window.innerWidth >= 768 && state.isMenuOpen) setMenuOpen(false);
});

/* ---------------------------------------------------------
   6. f. 스크롤 애니메이션 (Intersection Observer)
   --------------------------------------------------------- */
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('visible');
      observer.unobserve(target); // 한 번 나타나면 관찰 종료
    });
  },
  { threshold: REVEAL_THRESHOLD }
);

sections.forEach((section) => {
  section.classList.add('reveal'); // JS가 동작할 때만 숨김 처리
  revealObserver.observe(section);
});

/* ---------------------------------------------------------
   7. 초기 실행
   --------------------------------------------------------- */
renderTheme();
renderMenu();
handleScroll(); // 새로고침 시 스크롤 위치가 중간이어도 바로 반영

/* ---------------------------------------------------------
   8. 폼 검증 (상태 → 렌더링 흐름 3)
      입력 → 유효성 상태 변경 → 에러 메시지 표시/숨김
   --------------------------------------------------------- */
const form = document.querySelector('.contact-form');
const successMsg = document.querySelector('.form-success');
const FIELDS = ['name', 'email', 'message'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REQUIRED_MSG = {
  name: '이름을 입력해 주세요.',
  email: '이메일을 입력해 주세요.',
  message: '메시지를 입력해 주세요.',
};

// 보너스 3: Formspree 실제 전송 — 본인 폼 주소로 교체 (README에 명시)
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mgayadoy';
const IS_FORMSPREE_READY = !FORMSPREE_ENDPOINT.includes('YOUR_FORM_ID');
const submitBtn = form.querySelector('button[type="submit"]');
const SUBMIT_LABEL = submitBtn.textContent; // 'Send'

// 폼 상태
const formState = {
  errors: { name: '', email: '', message: '' },
  successName: '', // 전송 성공 시 표시할 이름 ('' 이면 성공 메시지 숨김)
  isSending: false, // 전송 중 여부
  sendError: '',    // 전송 실패 문구
};

// 한 필드 검사 → 에러 문구 반환 ('' 이면 통과)
const validateField = (field, value) => {
  const trimmed = value.trim();
  if (!trimmed) return REQUIRED_MSG[field];
  if (field === 'email' && !EMAIL_REGEX.test(trimmed)) {
    return '올바른 이메일 형식이 아닙니다. (예: name@example.com)';
  }
  return '';
};

// 렌더: 에러 상태 → 필드 옆 메시지 + 빨간 테두리
const renderFormErrors = () => {
  Object.entries(formState.errors).forEach(([field, message]) => {
    const input = form.elements[field];
    const errorEl = document.querySelector(`#${field}-error`);
    const hasError = Boolean(message);

    errorEl.textContent = message;
    input.classList.toggle('invalid', hasError);
    input.setAttribute('aria-invalid', String(hasError));
  });
};

// 렌더: 전송 상태 → 버튼 + 성공/실패 메시지
const renderFormStatus = () => {
  const { successName, isSending, sendError } = formState;

  submitBtn.disabled = isSending; // 전송 중 중복 클릭 방지
  submitBtn.textContent = isSending ? '전송 중...' : SUBMIT_LABEL;

  successMsg.classList.toggle('fail', Boolean(sendError));
  if (sendError) {
    successMsg.textContent = sendError;
  } else if (successName) {
    successMsg.textContent = `${successName}님, 메시지가 전송되었습니다. 감사합니다!`;
  } else {
    successMsg.textContent = '';
  }
};

// Formspree로 전송 (fetch + async/await)
const sendToFormspree = async (formData) => {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    body: formData,
    headers: { Accept: 'application/json' }, // 페이지 이동 대신 JSON 응답 받기
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    const detail = data.errors?.map(({ message }) => message).join(', ');
    throw new Error(detail || `서버 응답 오류 (${response.status})`);
  }
};

// input 이벤트: 에러가 떠 있는 필드는 고치는 즉시 다시 검사
form.addEventListener('input', (event) => {
  const { name: field, value } = event.target;
  if (!FIELDS.includes(field)) return;

  if (formState.errors[field]) {
    formState.errors[field] = validateField(field, value);
    renderFormErrors();
  }
  if (formState.successName || formState.sendError) {
    formState.successName = '';
    formState.sendError = '';
    renderFormStatus();
  }
});

// submit 이벤트: 전체 검사 → 통과 시 Formspree 전송 → 성공/실패 메시지
form.addEventListener('submit', async (event) => {
  event.preventDefault(); // 페이지 새로고침(기본 제출) 막기
  if (formState.isSending) return;

  FIELDS.forEach((field) => {
    formState.errors[field] = validateField(field, form.elements[field].value);
  });
  renderFormErrors();

  const firstError = FIELDS.find((field) => formState.errors[field]);
  if (firstError) {
    form.elements[firstError].focus(); // 첫 번째 오류 칸으로 커서 이동
    return;
  }

  const senderName = form.elements.name.value.trim();
  const formData = new FormData(form); // name, email, message 자동 수집
  formData.append('_subject', `[포트폴리오 문의] ${senderName}님의 메시지`); // 메일 제목

  formState.isSending = true;
  formState.sendError = '';
  formState.successName = '';
  renderFormStatus();

  try {
    if (IS_FORMSPREE_READY) {
      await sendToFormspree(formData);
    } else {
      console.warn('FORMSPREE_ENDPOINT가 설정되지 않아 실제 전송 없이 성공 처리합니다.');
    }
    formState.successName = senderName;
    form.reset();
  } catch (error) {
    formState.sendError = error instanceof TypeError
      ? '네트워크 연결을 확인해 주세요.'
      : `전송에 실패했습니다. (${error.message})`;
  } finally {
    formState.isSending = false;
    renderFormStatus();
  }
});

/* ---------------------------------------------------------
   9. GitHub API 연동 (상태 → 렌더링 흐름 2, 4)
      API 호출 → 로딩/성공/에러/빈 상태 → Projects 렌더링
      필터 클릭 → 필터 상태 → 목록 다시 렌더링 (보너스 1)
   --------------------------------------------------------- */
const GITHUB_USER = 'bigpark61';
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;
const projectsGrid = document.querySelector('.projects-grid');
const filterBox = document.querySelector('.project-filters');

// 프로젝트 상태
const projectState = {
  status: 'loading', // 'loading' | 'success' | 'error' | 'empty'
  repos: [],
  errorMessage: '',
  filter: 'All',
};

// innerHTML에 외부 데이터를 넣기 전 특수문자 처리 (보안)
const escapeHTML = (text) =>
  String(text).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[ch]);

// 저장소 객체 1개 → 카드 HTML (구조분해 할당 + 템플릿 리터럴)
const createCard = ({ name, description, language, stargazers_count, html_url }) => `
  <article class="card">
    <h3 class="card-title">${escapeHTML(name)}</h3>
    <p class="card-desc">${escapeHTML(description ?? '설명이 없습니다.')}</p>
    <div class="card-meta">
      <span>${escapeHTML(language ?? '기타')}</span>
      <span>⭐ ${stargazers_count}</span>
    </div>
    <a href="${html_url}" class="card-link" target="_blank" rel="noopener noreferrer">저장소 보기 →</a>
  </article>`;

// 렌더: 필터 버튼 (성공 상태일 때만 표시)
const renderFilters = () => {
  const { status, repos, filter } = projectState;
  if (status !== 'success') {
    filterBox.innerHTML = '';
    return;
  }
  const languages = ['All', ...new Set(repos.map(({ language }) => language ?? '기타'))];
  filterBox.innerHTML = languages
    .map((lang) => `
      <button type="button" class="filter-btn ${lang === filter ? 'active' : ''}"
              data-filter="${escapeHTML(lang)}">${escapeHTML(lang)}</button>`)
    .join('');
};

// 렌더: 상태별 Projects 영역
const renderProjects = () => {
  const { status, repos, errorMessage, filter } = projectState;

  if (status === 'loading') {
    projectsGrid.innerHTML = `
      <div class="status-msg">
        <div class="spinner"></div>
        <p>프로젝트를 불러오는 중...</p>
      </div>`;
    return;
  }

  if (status === 'error') {
    projectsGrid.innerHTML = `
      <div class="status-msg error">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <p class="status-detail">${escapeHTML(errorMessage)}</p>
        <button type="button" class="btn btn-primary retry-btn">다시 시도</button>
      </div>`;
    return;
  }

  if (status === 'empty') {
    projectsGrid.innerHTML = `
      <div class="status-msg">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>`;
    return;
  }

  // success: 필터 적용 후 map으로 카드 변환
  const visibleRepos = filter === 'All'
    ? repos
    : repos.filter(({ language }) => (language ?? '기타') === filter);

  projectsGrid.innerHTML = visibleRepos.map(createCard).join('');
};

const renderProjectSection = () => {
  renderFilters();
  renderProjects();
};

// API 호출: fetch + async/await + try/catch
const fetchRepos = async () => {
  projectState.status = 'loading';
  renderProjectSection();

  try {
    const response = await fetch(API_URL);

    // fetch는 403/404에도 에러를 던지지 않으므로 직접 확인
    if (!response.ok) {
      const { status } = response;
      if (status === 403 || status === 429) {
        throw new Error('GitHub API 요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해 주세요.');
      }
      if (status === 404) {
        throw new Error(`GitHub 사용자(${GITHUB_USER})를 찾을 수 없습니다.`);
      }
      throw new Error(`서버 응답 오류 (${status})`);
    }

    const data = await response.json();
    projectState.repos = data.filter(({ fork }) => !fork); // 포크한 저장소 제외
    projectState.filter = 'All';
    projectState.status = projectState.repos.length > 0 ? 'success' : 'empty';
  } catch (error) {
    projectState.errorMessage = error instanceof TypeError
      ? '네트워크 연결을 확인해 주세요.' // 오프라인 등 요청 자체 실패
      : error.message;
    projectState.status = 'error';
  }

  renderProjectSection();
};

// 이벤트 위임: 다시 시도 버튼 (innerHTML로 새로 생기는 버튼)
projectsGrid.addEventListener('click', (event) => {
  if (event.target.closest('.retry-btn')) fetchRepos();
});

// 이벤트 위임: 언어 필터 버튼
filterBox.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  projectState.filter = button.dataset.filter;
  renderProjectSection();
});

// 페이지 로드 시 1회 호출
fetchRepos();

/* ---------------------------------------------------------
   10. 보너스 2: Hero 타이핑 효과
       타이머 → 글자 수 상태 변경 → 보이는 글자 업데이트
   --------------------------------------------------------- */
const TYPING_SPEED = 80;        // 한 글자당 간격(ms)
const TYPING_START_DELAY = 500; // 시작 전 대기(ms)
const typingTarget = document.querySelector('.hero-desc');

// 타이핑 상태
const typingState = {
  chars: [], // 전체 문장을 글자 단위로 나눈 배열
  index: 0,  // 지금까지 보여 준 글자 수
};

// 렌더: 상태 → 앞에서부터 index 글자만 표시
const renderTyping = () => {
  const { chars, index } = typingState;
  typingTarget.textContent = chars.slice(0, index).join('');
};

// 한 글자 늘리고, 남았으면 다음 글자 예약
const typeNextChar = () => {
  if (typingState.index >= typingState.chars.length) return; // 끝
  typingState.index += 1;
  renderTyping();
  setTimeout(typeNextChar, TYPING_SPEED);
};

const startTyping = () => {
  if (!typingTarget) return;

  // HTML에 적힌 문장을 그대로 사용 (JS가 실패해도 문장은 보임)
  typingState.chars = [...typingTarget.textContent.trim()];

  // 움직임 줄이기 설정을 켠 사용자에게는 애니메이션 없이 전체 표시
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  typingState.index = reduceMotion ? typingState.chars.length : 0;

  typingTarget.classList.add('typing'); // 깜빡이는 커서 표시
  renderTyping();
  if (!reduceMotion) setTimeout(typeNextChar, TYPING_START_DELAY);
};

startTyping();