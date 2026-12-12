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
  scrollTopBtn.classList.toggle('show', scrollY > SCROLL_TOP_THRESHOLD);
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

// 폼 상태
const formState = {
  errors: { name: '', email: '', message: '' },
  successName: '', // 전송 성공 시 표시할 이름 ('' 이면 성공 메시지 숨김)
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

// 렌더: 성공 상태 → 성공 메시지
const renderFormSuccess = () => {
  const { successName } = formState;
  successMsg.textContent = successName
    ? `${successName}님, 메시지가 전송되었습니다. 감사합니다!`
    : '';
};

// input 이벤트: 에러가 떠 있는 필드는 고치는 즉시 다시 검사
form.addEventListener('input', (event) => {
  const { name: field, value } = event.target;
  if (!FIELDS.includes(field)) return;

  if (formState.errors[field]) {
    formState.errors[field] = validateField(field, value);
    renderFormErrors();
  }
  if (formState.successName) {
    formState.successName = '';
    renderFormSuccess();
  }
});

// submit 이벤트: 전체 검사 → 통과 시 성공 메시지
form.addEventListener('submit', (event) => {
  event.preventDefault(); // 페이지 새로고침(기본 제출) 막기

  FIELDS.forEach((field) => {
    formState.errors[field] = validateField(field, form.elements[field].value);
  });
  renderFormErrors();

  const firstError = FIELDS.find((field) => formState.errors[field]);
  if (firstError) {
    form.elements[firstError].focus(); // 첫 번째 오류 칸으로 커서 이동
    return;
  }

  formState.successName = form.elements.name.value.trim();
  renderFormSuccess();
  form.reset();
});

/* ---------------------------------------------------------
   9. GitHub API →  다음 단계에서 추가
   --------------------------------------------------------- */