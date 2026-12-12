# MyWebPage 포트폴리오 과제 수행 가이드

> **과제:** AI/SW 도구학습 (AI/SW Basic) — 나를 소개하는 웹페이지 처음부터 만들기
> **수행자:** 박경부 (이노베이션 아카데미 올인원 과정)
> **저장소:** https://github.com/bigpark61/MyWebPage
> **배포 예정 URL:** https://bigpark61.github.io/MyWebPage/
> **작성일:** 2026-12-12

---

## 목차

1. [과제 개요](#1-과제-개요)
2. [진행 현황](#2-진행-현황)
3. [단계별 수행 절차](#3-단계별-수행-절차)
4. [요구사항별 구현 코드](#4-요구사항별-구현-코드)
5. [보너스 과제](#5-보너스-과제)
6. [테스트 체크리스트](#6-테스트-체크리스트)
7. [남은 작업: 점검, 배포, README](#7-남은-작업-점검-배포-readme)
8. [평가 대비: 과제 목표 답변 정리](#8-평가-대비-과제-목표-답변-정리)
9. [용어 정리](#9-용어-정리)

---

## 1. 과제 개요

### 목표
외부 라이브러리 없이 **순수 HTML/CSS/JavaScript**로 반응형 포트폴리오 사이트를 만들고 GitHub Pages로 배포한다.
핵심은 UI 완성도보다 **"이벤트 → 상태 변경 → 화면 업데이트"** 흐름을 이해하는 것이며, 다음 미션인 React 학습의 기반이 된다.

### 최종 결과물 조건
| 항목 | 내용 |
|---|---|
| 반응형 | 모바일·태블릿·데스크톱. Hero, About, Skills, Projects, Contact, Footer 섹션 |
| 인터랙티브 UI | 다크 모드, 햄버거 메뉴, 부드러운 스크롤, 스크롤 애니메이션, 폼 유효성 검사 |
| 외부 API | GitHub 저장소 목록을 Projects에 동적 렌더링, 로딩/에러/빈 상태 UI |
| 상태 유지 | 다크 모드 설정을 localStorage에 저장 |
| 배포 | GitHub Pages 공개 URL |

### 제약 조건
- React, Vue, jQuery, Bootstrap, Tailwind 등 외부 라이브러리 금지 (Font Awesome, Google Fonts만 허용)
- `var` 금지 → `const`, `let`만 사용
- HTML `onclick` 금지 → `addEventListener` 사용
- 인라인 스타일(`style="..."`) 금지
- 최신 Chrome에서 정상 동작
- GitHub API 비인증 호출은 **시간당 60회** 제한 → 403 응답 시 에러 UI 표시

### 제출물
- GitHub 저장소 URL
- 배포된 사이트 URL (GitHub Pages)
- 데스크톱 / 모바일 / 다크 모드 스크린샷

---

## 2. 진행 현황

### ✅ 완료
| 단계 | 내용 |
|---|---|
| 0 | 개발 환경 준비 (Git, VS Code, Live Server) |
| 1 | 저장소 clone, 폴더 구조 생성 |
| 2 | HTML 시맨틱 마크업 (`index.html`) |
| 3 | CSS 변수, 다크 모드 변수, 모바일 퍼스트 반응형 (`css/style.css`) |
| 4–5 | JS 인터랙션 6종 (햄버거, 부드러운 스크롤, 스크롤 탑, 네비 배경, 다크 모드, 스크롤 애니메이션) |
| — | 자기소개 문구 작성 및 반영 |
| 6 | Contact 폼 유효성 검사 |
| 7 | GitHub API 연동 + 상태별 UI + 언어 필터 |
| 보너스 | 1 언어 필터 / 2 타이핑 효과 / 3 Formspree 전송 / 4 시스템 다크 모드 감지 |

### ⏳ 남은 작업
| 항목 | 상태 |
|---|---|
| Formspree 폼 주소 입력 (`FORMSPREE_ENDPOINT`) | 가입 후 직접 입력 필요 |
| 전체 자체 점검 (6장 체크리스트) | 미실시 |
| GitHub Pages 배포 | 미실시 |
| README 작성 + 스크린샷 | 미실시 |

### ⚠️ 확인·결정이 필요한 사항
| 항목 | 내용 | 조치 (선택) |
|---|---|---|
| 라이트 모드 네비 배경 변화가 약함 | Hero 배경(흰색)과 스크롤 후 헤더 배경(흰색 95%)이 비슷해 주로 그림자만 보임 | `:root`의 `--color-header-scrolled`를 `rgba(238, 240, 255, 0.95)` 등으로 변경 |
| 다크 모드 새로고침 시 깜빡임 | `defer` 스크립트가 HTML을 다 읽은 뒤 실행되어 잠깐 흰 화면이 보일 수 있음 | 요구사항 영향 없음. 필요 시 개선 |
| 모바일에서 타이핑 중 버튼 이동 | 소개 문장이 두 줄로 넘어가면 버튼이 한 번 내려감 | `.hero-desc`의 `min-height`를 `3.2em`으로 |
| 시스템 다크 모드 실시간 반영 | 현재는 페이지 열릴 때 한 번만 확인 | 8-6절의 `change` 리스너 추가 (선택) |

---

## 3. 단계별 수행 절차

### 0단계: 개발 환경 준비
```bash
git --version
git config --global user.name "bigpark61"
git config --global user.email "본인GitHub이메일"
git config --global --list
```
- VS Code 확장: **Live Server** (Ritwick Dey)
- Live Server 역할: 로컬 웹 서버(`http://127.0.0.1:5500`)로 열어 GitHub Pages와 비슷한 환경을 재현하고, 저장하면 자동 새로고침
  - `fetch`, `localStorage`가 `file://`보다 안정적으로 동작
  - 같은 Wi-Fi의 휴대폰에서 `http://PC의IP:5500`으로 실기기 테스트 가능

### 1단계: Clone과 폴더 구조
**VS Code:** `Ctrl+Shift+P` → `Git: Clone` → `https://github.com/bigpark61/MyWebPage.git` → 상위 폴더 선택 → Open

**터미널:**
```bash
git clone https://github.com/bigpark61/MyWebPage.git
cd MyWebPage
code .
```

**폴더 구조**
```
MyWebPage/
├─ index.html
├─ README.md
├─ css/style.css
├─ js/main.js
└─ images/          ← profile.jpg (빈 폴더는 Git에 안 올라가므로 이미지 또는 .gitkeep 필요)
```

**첫 push 문제 해결**
| 증상 | 해결 |
|---|---|
| 브랜치가 `master` | `git branch -M main` → `git push -u origin main` |
| Authentication failed | VS Code 계정 아이콘에서 GitHub 로그인 또는 Personal Access Token 사용 |

**작업 흐름**
```
코드 작성 → Live Server 확인 → git add → commit → push
```

### 2단계: HTML 시맨틱 마크업
```
<header>
  <nav>  로고 | 메뉴(앵커 링크) | 다크모드 버튼 | 햄버거 버튼
<main>
  <section id="hero">      인사말 + CTA 버튼
  <section id="about">     자기소개 + 프로필 이미지
  <section id="skills">    기술 스택
  <section id="projects">  필터 자리 + 카드 자리 (JS가 채움)
  <section id="contact">   문의 폼
<footer>  저작권 + 소셜 링크
<button>  스크롤 탑
```
- 앵커: `href="#about"` ↔ `id="about"`
- 이미지 `alt`, `label for` ↔ `input id` 연결
- `<form novalidate>`: 브라우저 기본 검증 끄고 JS 검증 사용
- JS 연결: `<script src="js/main.js" defer></script>`

**반영된 자기소개 문구**
| 위치 | 내용 |
|---|---|
| `<title>` | 박경부 \| Portfolio |
| Hero 제목 | I am 박경부. |
| Hero 한 줄 소개 | AI 시대, 일하는 방식을 바꾸는 기술을 배우고 직접 만들어 봅니다. |
| About 1 | 안녕하세요, 이노베이션 아카데미 올인원 과정 교육생 박경부입니다. |
| About 2 | (사)경남인공지능ICT협회 사무국장으로 일하고 있는 재직자로, AI 시대에 AI를 잘 활용하기 위해 직접 배우고 있습니다. |
| 이미지 alt | 박경부의 프로필 사진 |
| Footer | © 2026 박경부. All rights reserved. |

### 3단계: CSS
1. `:root`에 색상·폰트·간격 변수 정의
2. `[data-theme="dark"]`에 다크 모드 변수 정의
3. 모바일 퍼스트 기본 스타일 (메뉴 숨김, 햄버거 표시)
4. 네비게이션 **Flexbox**, Projects 카드 **Grid**
5. 브레이크포인트 `768px`(태블릿), `1024px`(데스크톱)
6. 버튼·카드 hover + transition, 카드 box-shadow
7. JS가 붙일 상태 클래스 미리 정의

| 클래스 | 대상 | 효과 |
|---|---|---|
| `.active` | `.nav-menu`, `.hamburger` | 메뉴 열림, ☰ → ✕ |
| `.scrolled` | `.header` | 배경 + 그림자 |
| `.show` | `.scroll-top` | 버튼 표시 |
| `.reveal` → `.visible` | 섹션 | 떠오르는 애니메이션 |
| `.invalid` | 입력칸 | 빨간 테두리 |
| `.fail` | `.form-success` | 빨간 실패 메시지 |
| `.typing` | `.hero-desc` | 깜빡이는 커서 |
| `.filter-btn.active` | 필터 버튼 | 선택 강조 |

### 4–5단계: JS 인터랙션
`main.js` 구성 (486줄)

| 섹션 | 내용 |
|---|---|
| 0 | 설정값 (README에 명시할 기준값) |
| 1 | DOM 요소 선택 |
| 2 | 상태 (`state`: theme, isMenuOpen) |
| 3 | 렌더 함수 (`renderTheme`, `renderMenu`) |
| 4 | 상태 변경 함수 (`setTheme`, `setMenuOpen`) |
| 5 | 이벤트 연결 (햄버거, 부드러운 스크롤, 스크롤 탑, 스크롤, 다크 모드, resize) |
| 6 | 스크롤 애니메이션 (Intersection Observer) |
| 7 | 초기 실행 |
| 8 | 폼 검증 + Formspree 전송 |
| 9 | GitHub API 연동 + 상태별 UI + 언어 필터 |
| 10 | Hero 타이핑 효과 |

### 커밋 메시지 기록
```bash
git commit -m "init: 프로젝트 폴더 구조 생성"
git commit -m "feat: 시맨틱 HTML 구조 작성"
git commit -m "style: CSS 변수, 모바일 퍼스트 반응형 레이아웃"
git commit -m "feat: 햄버거 메뉴, 스크롤 인터랙션, 다크 모드, 스크롤 애니메이션"
git commit -m "content: 자기소개 문구 작성"
git commit -m "feat: Contact 폼 유효성 검사"
git commit -m "feat: GitHub API 연동, 상태별 UI, 언어 필터"
git commit -m "feat: Hero 타이핑 효과 (보너스 2)"
git commit -m "feat: Formspree로 문의 폼 실제 전송 (보너스 3)"
```

---

## 4. 요구사항별 구현 코드

### 4-1. 프로젝트 기본 구성
| 요구사항 | 구현 |
|---|---|
| index.html / css / js / images 분리 | 1단계 폴더 구조 |
| 외부 CSS·JS 연결 | `<link rel="stylesheet" href="css/style.css">`, `<script src="js/main.js" defer>` |
| VS Code + Live Server | 0단계 |

### 4-2. HTML 시맨틱 마크업
| 태그 | 위치 | 선택 기준 |
|---|---|---|
| `<header>` | 상단 | 페이지 머리말 |
| `<nav>` | 메뉴 | 이동 링크 묶음 |
| `<main>` | Hero~Contact | 핵심 내용, 페이지당 하나 |
| `<section>` | 각 섹션 | 제목이 있는 주제별 구역 |
| `<article>` | 프로젝트 카드 | 떼어 내도 의미가 통하는 독립 콘텐츠 |
| `<footer>` | 하단 | 맺음말 |
| `<button>` / `<a>` | 동작 / 이동 | 실행은 button, 이동은 a |

### 4-3. CSS 레이아웃 & 반응형

**CSS 변수 + 다크 모드**
```css
:root {
  --color-bg: #ffffff;
  --color-text: #222222;
  --color-primary: #4f46e5;
  /* ... */
}
[data-theme="dark"] {
  --color-bg: #121212;
  --color-text: #eeeeee;
  --color-primary: #818cf8;
  /* ... */
}
```

**Flexbox: 네비게이션**
```css
.nav {
  display: flex;
  justify-content: space-between; /* 로고 왼쪽, 메뉴/버튼 오른쪽 */
  align-items: center;
}
```

**Grid: Projects 카드**
```css
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-lg);
}
```

**반응형 (모바일 퍼스트)**
```css
/* 기본 = 모바일: 메뉴 숨김, 햄버거 표시 */
@media (min-width: 768px)  { /* 메뉴 가로 표시, 햄버거 숨김, About 가로 배치 */ }
@media (min-width: 1024px) { /* 여백·제목·프로필 확대 */ }
```

**hover + transition + box-shadow**
```css
.btn { transition: background-color var(--transition), color var(--transition), transform var(--transition); }
.btn:hover { transform: translateY(-2px); }

.card {
  box-shadow: var(--shadow);                 /* 0 4px 12px rgba(0,0,0,0.08) */
  transition: transform var(--transition), box-shadow var(--transition);
}
.card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-hover);           /* 0 8px 24px rgba(0,0,0,0.15) */
}
```

### 4-4. JavaScript 기초 (DOM & 이벤트)
| 요구사항 | 구현 위치 |
|---|---|
| `defer` | `index.html` `<head>` |
| `const`/`let`만 | 전체 (`var` 0개, 재할당 없어 모두 `const`) |
| `addEventListener` (onclick 금지) | `main.js` 전체 |
| `querySelector` / `querySelectorAll` | 섹션 1, 8, 9 |
| `textContent` | 테마 아이콘, 폼 에러·성공 문구, 타이핑 |
| `innerHTML` | Projects 카드·상태 화면, 필터 버튼 |
| `classList.add` | `reveal`, `visible`, 스크롤 탑 `show` |
| `classList.remove` | 스크롤 탑 `show` 제거 |
| `classList.toggle` | 메뉴 `active`, 헤더 `scrolled`, 입력칸 `invalid`, `fail` |
| `click` / `submit` / `scroll` / `input` | 섹션 5, 8, 9 |
| `event.preventDefault()` | 폼 submit, 메뉴 링크 click |

**연결된 이벤트 전체**
| 요소 | 이벤트 | 동작 |
|---|---|---|
| `.hamburger` | click | 메뉴 열기/닫기 |
| 메뉴 링크·로고·Hero 버튼 | click | 부드러운 스크롤 + 메뉴 닫기 |
| `.theme-toggle` | click | 다크 모드 전환 |
| `.scroll-top` | click | 맨 위로 |
| `window` | scroll | 헤더 배경, 스크롤 탑 표시 |
| `window` | resize | 768px 이상이면 메뉴 초기화 |
| `.contact-form` | submit | 검사 + 전송 |
| `.contact-form` | input | 에러 칸 실시간 재검사 |
| `.projects-grid` | click (위임) | 다시 시도 |
| `.project-filters` | click (위임) | 언어 필터 |

### 4-5. 인터랙션

#### a. 햄버거 메뉴 토글
```js
const renderMenu = () => {
  const { isMenuOpen } = state;
  navMenu.classList.toggle('active', isMenuOpen);
  hamburger.classList.toggle('active', isMenuOpen);
  hamburger.setAttribute('aria-expanded', String(isMenuOpen));
};
const setMenuOpen = (isOpen) => { state.isMenuOpen = isOpen; renderMenu(); };

hamburger.addEventListener('click', () => setMenuOpen(!state.isMenuOpen));
```
> `toggle('active', 조건)`은 `toggle('active')`에 조건 인자를 더한 형태. 상태값을 그대로 반영해 화면과 상태가 항상 일치.

#### b. 부드러운 스크롤
```css
html { scroll-behavior: smooth; }
section { scroll-margin-top: var(--header-height); } /* 고정 헤더에 제목이 가리지 않게 */
```
```js
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false); // 모바일 메뉴 닫기
  });
});
```

#### c. 스크롤 탑 버튼 (기준 300px)
```js
const SCROLL_TOP_THRESHOLD = 300;

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const handleScroll = () => {
  const { scrollY } = window;
  if (scrollY > SCROLL_TOP_THRESHOLD) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
  header.classList.toggle('scrolled', scrollY > NAV_SCROLL_THRESHOLD);
};
window.addEventListener('scroll', handleScroll);
handleScroll(); // 중간 위치에서 새로고침해도 바로 반영
```

#### d. 네비게이션 배경 변경 (기준 60px)
```js
const NAV_SCROLL_THRESHOLD = 60;
header.classList.toggle('scrolled', scrollY > NAV_SCROLL_THRESHOLD);
```
```css
.header.scrolled {
  background-color: var(--color-header-scrolled);
  box-shadow: var(--shadow);
}
```

#### e. 다크 모드 + localStorage
```js
const getInitialTheme = () => {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) return saved;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
};

const renderTheme = () => {
  const { theme } = state;
  root.dataset.theme = theme;                                // <html data-theme="dark">
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
};

const setTheme = (newTheme) => {
  state.theme = newTheme;
  localStorage.setItem(THEME_KEY, newTheme);
  renderTheme();
};

themeToggle.addEventListener('click', () => {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');
});
```

#### f. 스크롤 애니메이션 (threshold 0.2)
```js
const REVEAL_THRESHOLD = 0.2;
const sections = document.querySelectorAll('main section:not(#hero)');

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add('visible');
    observer.unobserve(target);
  });
}, { threshold: REVEAL_THRESHOLD });

sections.forEach((section) => {
  section.classList.add('reveal'); // JS가 동작할 때만 숨김
  revealObserver.observe(section);
});
```
```css
.reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.6s ease, transform 0.6s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
```

### 4-6. 폼 UX
| 요구사항 | 구현 |
|---|---|
| 이름·이메일·메시지 폼 | `index.html` Contact 섹션 |
| 필수값 검증 | `value.trim()`이 비면 에러 |
| 이메일 형식 검증 | `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` |
| 에러를 필드 근처 표시 | 각 입력칸 아래 `#name-error` 등 + `.invalid` |
| `preventDefault` + 성공 메시지 | submit 핸들러 |

```js
const validateField = (field, value) => {
  const trimmed = value.trim();
  if (!trimmed) return REQUIRED_MSG[field];
  if (field === 'email' && !EMAIL_REGEX.test(trimmed)) {
    return '올바른 이메일 형식이 아닙니다. (예: name@example.com)';
  }
  return '';
};

const renderFormErrors = () => {
  Object.entries(formState.errors).forEach(([field, message]) => {
    const input = form.elements[field];
    document.querySelector(`#${field}-error`).textContent = message;
    input.classList.toggle('invalid', Boolean(message));
  });
};
```

### 4-7. ES6+ 문법 & 배열 메서드
| 문법 | 사용 예 |
|---|---|
| 화살표 함수 | 모든 함수, 이벤트·배열 콜백 |
| 템플릿 리터럴 | `createCard`, 상태 화면, 필터 버튼, `` `#${field}-error` ``, API URL |
| 구조분해 (객체) | `const { theme } = state`, `const { scrollY } = window`, `({ name, description, ... })` |
| 구조분해 (배열) | `([field, message])` |
| 구조분해 (이름 변경) | `const { name: field, value } = event.target` |
| `map` | 저장소 → 카드 HTML, 언어 목록 → 필터 버튼 |
| `filter` | 포크 제외, 언어 필터 |
| `forEach` | 링크 이벤트, 섹션 관찰, 폼 필드 검사 |
| 기타 | `find`, `includes`, 스프레드 `...`, `Set`, `??`, `?.` |

```js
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

projectsGrid.innerHTML = visibleRepos.map(createCard).join('');
```

### 4-8. 비동기 처리 & API 연동
```js
const GITHUB_USER = 'bigpark61';
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;

const fetchRepos = async () => {
  projectState.status = 'loading';
  renderProjectSection();

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      const { status } = response;
      if (status === 403 || status === 429) throw new Error('GitHub API 요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해 주세요.');
      if (status === 404) throw new Error(`GitHub 사용자(${GITHUB_USER})를 찾을 수 없습니다.`);
      throw new Error(`서버 응답 오류 (${status})`);
    }
    const data = await response.json();
    projectState.repos = data.filter(({ fork }) => !fork);
    projectState.filter = 'All';
    projectState.status = projectState.repos.length > 0 ? 'success' : 'empty';
  } catch (error) {
    projectState.errorMessage = error instanceof TypeError
      ? '네트워크 연결을 확인해 주세요.'
      : error.message;
    projectState.status = 'error';
  }

  renderProjectSection();
};
```

**상태별 UI**
| 상태 | 화면 |
|---|---|
| loading | 스피너 + "프로젝트를 불러오는 중..." |
| success | 카드 리스트 |
| error | "프로젝트를 불러올 수 없습니다." + 원인 + [다시 시도] |
| empty | "표시할 프로젝트가 없습니다." |

**핵심 포인트**
- `fetch`는 403/404에서 자동으로 실패하지 않음 → `response.ok` 확인 후 직접 `throw`
- 오프라인 등 요청 자체 실패는 `TypeError`
- `escapeHTML()`로 외부 데이터를 `innerHTML`에 넣기 전 특수문자 처리 (XSS 방지)
- "다시 시도"·필터 버튼은 나중에 생기는 요소라 **이벤트 위임** 사용

### 4-9. 상태 관리 패턴
| # | 기능 | 이벤트 | 상태 변경 | 화면 업데이트 |
|---|---|---|---|---|
| 1 | 다크 모드 | 토글 `click` | `state.theme` (+ localStorage) | `renderTheme()` |
| 2 | GitHub API | 로드, 다시 시도 `click` | `projectState.status` | `renderProjects()` |
| 3 | 폼 검증·전송 | `submit`, `input` | `formState.errors`, `successName`, `isSending`, `sendError` | `renderFormErrors()`, `renderFormStatus()` |
| 4 | 언어 필터 | 필터 `click` | `projectState.filter` | `renderProjectSection()` |
| 5 | 햄버거 메뉴 | 햄버거 `click` | `state.isMenuOpen` | `renderMenu()` |
| 6 | 타이핑 효과 | 타이머 | `typingState.index` | `renderTyping()` |

> 이벤트 핸들러는 상태만 바꾸고, 화면은 render 함수가 상태를 보고 그린다. (UI = f(state))

---

## 5. 보너스 과제

### 보너스 1: 언어별 필터 ✅
```js
const languages = ['All', ...new Set(repos.map(({ language }) => language ?? '기타'))];

const visibleRepos = filter === 'All'
  ? repos
  : repos.filter(({ language }) => (language ?? '기타') === filter);

filterBox.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  projectState.filter = button.dataset.filter;
  renderProjectSection();
});
```
- API를 다시 호출하지 않고 받아 둔 데이터를 다시 걸러서 그림

### 보너스 2: 타이핑 효과 ✅
```js
const TYPING_SPEED = 80;
const typingState = { chars: [], index: 0 };

const renderTyping = () => {
  const { chars, index } = typingState;
  typingTarget.textContent = chars.slice(0, index).join('');
};

const typeNextChar = () => {
  if (typingState.index >= typingState.chars.length) return;
  typingState.index += 1;
  renderTyping();
  setTimeout(typeNextChar, TYPING_SPEED);
};
```
- HTML 문장을 읽어 사용 (JS 실패 시에도 문장 표시)
- `prefers-reduced-motion` 사용자에게는 애니메이션 없이 표시
- CSS `::after`로 깜빡이는 커서, `min-height`로 버튼 흔들림 방지

### 보너스 3: Formspree 실제 전송 ✅ (주소 입력 필요)
**설정 절차**
1. https://formspree.io 가입 → **인증 메일 확인**
2. New Form 생성 → 받을 이메일 지정
3. Endpoint 복사 (`https://formspree.io/f/xxxxxxxx`)
4. `main.js`의 `FORMSPREE_ENDPOINT`에 입력

```js
const sendToFormspree = async (formData) => {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    body: formData,
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    const detail = data.errors?.map(({ message }) => message).join(', ');
    throw new Error(detail || `서버 응답 오류 (${response.status})`);
  }
};
```
- 라이브러리 없이 `fetch`로 연동 (제약 조건 준수)
- 전송 중 버튼 비활성화 + "전송 중...", 실패 시 빨간 메시지 + 입력 유지
- `_subject` 필드로 메일 제목 지정, `email` 칸은 답장 주소로 사용
- 주소 미입력 시 실제 전송 없이 성공 처리 (Console 경고)
- 무료 플랜 월 제출 횟수 제한 있음 / reCAPTCHA 관련 오류 시 폼 Settings 확인

### 보너스 4: 시스템 다크 모드 감지 ✅
- `getInitialTheme()`에서 `matchMedia('(prefers-color-scheme: dark)')` 확인
- 우선순위: localStorage 저장값 > OS 설정
- (선택) 실시간 반영 코드:
```js
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
  if (localStorage.getItem(THEME_KEY)) return;
  state.theme = event.matches ? 'dark' : 'light';
  renderTheme();
});
```

---

## 6. 테스트 체크리스트

### 6-1. 제약 조건 점검
- [ ] `Ctrl+Shift+F`로 `var ` 검색 → JS에 0개 (CSS의 `var(--...)`는 무관)
- [ ] `onclick` 검색 → 0개
- [ ] `style="` 검색 → 0개
- [ ] 외부 라이브러리 `<script>`/`<link>` 없음
- [ ] F12 Console에 빨간 에러 없음

### 6-2. 반응형 (F12 → `Ctrl+Shift+M`)
- [ ] 767px 이하: 메뉴 숨김, ☰ 표시
- [ ] 768px 이상: 메뉴 가로, ☰ 숨김, About 가로 배치
- [ ] 1024px 이상: 여백·제목 확대
- [ ] 카드 열 개수가 폭에 따라 자동 변경

### 6-3. 인터랙션
| 기능 | 확인 방법 | 기대 결과 |
|---|---|---|
| 햄버거 | 모바일 폭에서 ☰ 클릭 → 다시 클릭 | 메뉴 열림·☰→✕ / 닫힘 |
| 부드러운 스크롤 | 메뉴 클릭 | 부드럽게 이동, 제목이 헤더에 안 가림, 모바일 메뉴 자동 닫힘 |
| 스크롤 탑 | 300px 이상 스크롤 → ↑ 클릭 | 버튼 등장 → 맨 위로 |
| 네비 배경 | 60px 이상 스크롤 | 헤더에 배경·그림자 |
| 다크 모드 | 🌙 클릭 → F5 | 다크 유지, Application > Local Storage에 `theme: dark` |
| 스크롤 애니메이션 | 천천히 스크롤 | 섹션이 아래에서 떠오름 |
| hover | 카드·버튼에 마우스 | 위로 뜨고 그림자·색 변화 |
| 타이핑 | 새로고침 | 한 글자씩 + 커서 깜빡임 |

### 6-4. 폼
| 테스트 | 기대 결과 |
|---|---|
| 빈 채로 Send | 세 칸 에러, 커서가 이름 칸으로 |
| 공백만 입력 | "입력해 주세요" |
| `abc`, `abc@`, `abc@naver` | 이메일 형식 에러 |
| 에러 칸 수정 | 타이핑 즉시 에러 사라짐 |
| 정상 제출 | "전송 중..." → 초록 성공 메시지, 폼 초기화, 주소창 변화 없음 |
| (Formspree) | 메일 수신 확인 (스팸함 포함) |

### 6-5. GitHub API 상태
| 상태 | 방법 | 원상 복구 |
|---|---|---|
| 로딩 | Network → Slow 3G → 새로고침 | No throttling |
| 성공 | 새로고침 | — |
| 에러(네트워크) | Network → Offline → 새로고침 → 복구 후 [다시 시도] | No throttling |
| 에러(404) | `GITHUB_USER`를 잘못된 값으로 | `'bigpark61'`로 복구 |
| 빈 상태 | `projectState.repos = [];` 임시 추가 | **줄 삭제** |
| 필터 | 언어 버튼 클릭, Network에 새 요청 없는지 확인 | — |

> 남은 API 호출 횟수: Network → 요청 → Response Headers의 `x-ratelimit-remaining`

### 6-6. 스크린샷 (README·제출용)
- [ ] 데스크톱 (라이트)
- [ ] 모바일 (메뉴 열린 상태 포함)
- [ ] 다크 모드
- [ ] Projects 상태별: 로딩 / 성공 / 에러 / 빈 상태
- [ ] 폼 에러 / 성공

---

## 7. 남은 작업: 점검, 배포, README

### 7-1. GitHub Pages 배포
1. 모든 변경 push
2. 저장소 **Settings → Pages**
3. Source: **Deploy from a branch**, Branch: **main** / **/(root)** → Save
4. 몇 분 후 `https://bigpark61.github.io/MyWebPage/` 접속
5. 배포 URL에서 6장 체크리스트 다시 확인
   - 이미지가 깨지면 경로(상대 경로, 대소문자) 확인
6. (Formspree) 허용 도메인을 `bigpark61.github.io`로 제한 가능

### 7-2. README 템플릿
````markdown
# 박경부 포트폴리오 (MyWebPage)

AI 시대, 일하는 방식을 바꾸는 기술을 배우고 직접 만들어 봅니다.
순수 HTML/CSS/JavaScript로 만든 반응형 포트폴리오 웹사이트입니다.

## 배포 URL
https://bigpark61.github.io/MyWebPage/

## 사용 기술
- HTML5 (시맨틱 마크업)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition)
- JavaScript ES6+ (DOM, 이벤트, fetch, async/await, Intersection Observer, localStorage)
- GitHub REST API, Formspree
- 외부 라이브러리 없음

## 주요 기능
- 반응형 레이아웃 (모바일 퍼스트, 768px / 1024px)
- 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑 버튼, 네비게이션 배경 변경
- 다크 모드 (localStorage 저장, 시스템 설정 감지)
- 스크롤 애니메이션 (Intersection Observer)
- GitHub 저장소 동적 렌더링 (로딩 / 성공 / 에러 / 빈 상태)
- 문의 폼 유효성 검사 + Formspree 실제 전송

## 인터랙션 기준값
| 기능 | 기준값 | 위치 |
|---|---|---|
| 스크롤 탑 버튼 표시 | 300px | `js/main.js` `SCROLL_TOP_THRESHOLD` |
| 네비게이션 배경 변경 | 60px | `js/main.js` `NAV_SCROLL_THRESHOLD` |
| 스크롤 애니메이션 threshold | 0.2 | `js/main.js` `REVEAL_THRESHOLD` |
| 타이핑 속도 | 80ms/글자 | `js/main.js` `TYPING_SPEED` |

## 상태 관리 패턴: 이벤트 → 상태 변경 → 화면 업데이트
| 기능 | 이벤트 | 상태 | 렌더 |
|---|---|---|---|
| 다크 모드 | 토글 click | `state.theme` | `renderTheme()` |
| GitHub API | 로드 / 다시 시도 | `projectState.status` | `renderProjects()` |
| 폼 검증 | submit / input | `formState.errors` | `renderFormErrors()` |
| 언어 필터 | 필터 click | `projectState.filter` | `renderProjectSection()` |
| 햄버거 메뉴 | click | `state.isMenuOpen` | `renderMenu()` |

## 보너스 과제
- [x] 1. 언어별 프로젝트 필터 (`array.filter()`)
- [x] 2. Hero 타이핑 효과
- [x] 3. Formspree 실제 이메일 전송 (`FORMSPREE_ENDPOINT`)
- [x] 4. 시스템 다크 모드 감지 (`prefers-color-scheme`)

## 스크린샷
| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![desktop](images/screenshot-desktop.png) | ![mobile](images/screenshot-mobile.png) | ![dark](images/screenshot-dark.png) |

### Projects 상태별 UI
| 로딩 | 성공 | 에러 | 빈 상태 |
|---|---|---|---|
| ![loading](images/state-loading.png) | ![success](images/state-success.png) | ![error](images/state-error.png) | ![empty](images/state-empty.png) |

## 폴더 구조
```
MyWebPage/
├─ index.html
├─ css/style.css
├─ js/main.js
└─ images/
```
````

---

## 8. 평가 대비: 과제 목표 답변 정리

### 8-1. 시맨틱 태그를 쓰는 이유와 구조 설계 기준
> 시맨틱 태그는 태그 이름이 내용의 역할을 나타내는 태그입니다. 스크린리더가 영역을 구분해 읽을 수 있어 접근성이 좋아지고, 검색엔진이 핵심 내용을 파악할 수 있으며, 코드만 봐도 구조가 보여 유지보수가 쉽습니다. 방문자가 읽는 순서를 기준으로 Hero → About → Skills → Projects → Contact로 설계했고, 상단은 `header`/`nav`, 핵심 내용은 `main`, 주제별 구역은 `section`, 독립 콘텐츠인 프로젝트 카드는 `article`로 만들었습니다. 배치만을 위한 묶음은 `div`를 썼습니다.

### 8-2. Flexbox와 Grid의 차이와 선택 기준
> Flexbox는 한 방향으로 나열·정렬하는 1차원 도구, Grid는 행과 열을 동시에 다루는 2차원 도구입니다. 로고와 메뉴를 양 끝에 두는 네비게이션은 Flexbox의 `space-between`, 여러 줄로 폭을 맞춰야 하는 카드 목록은 Grid의 `repeat(auto-fit, minmax(260px, 1fr))`을 써서 미디어 쿼리 없이 열 수가 자동으로 바뀌게 했습니다. Flexbox로 카드를 만들면 마지막 줄 카드가 늘어나는 문제가 있습니다.

### 8-3. querySelector → addEventListener 흐름
> 브라우저는 HTML을 DOM 트리로 만들고, `querySelector`로 CSS 선택자를 이용해 요소를 찾은 뒤, `addEventListener`로 이벤트와 실행할 함수를 등록합니다. 사용자가 행동하면 브라우저가 그 함수를 실행합니다. `onclick` 대신 쓴 이유는 구조와 동작을 분리하고, 여러 함수 등록과 이벤트 위임 같은 세밀한 제어가 가능하기 때문입니다. `defer`로 DOM 완성 후 실행되게 해서 요소를 항상 찾을 수 있습니다.

### 8-4. 화살표 함수, 구조분해 할당, map/filter
> 세 문법 모두 코드를 짧고 의도가 드러나게 합니다. 화살표 함수로 모든 함수와 콜백을 간결하게 썼고, 구조분해 할당으로 GitHub 데이터에서 필요한 다섯 값만 매개변수에서 바로 꺼냈습니다. `map`으로 저장소 데이터를 카드 HTML로 변환하고 `filter`로 포크 저장소 제외와 언어 필터를 구현했습니다. 원본 배열을 바꾸지 않아서 필터를 바꿔도 API를 다시 호출하지 않습니다.

### 8-5. fetch, async/await와 상태별 UI
> 서버 요청은 시간이 걸려 화면이 멈추지 않도록 비동기로 처리했습니다. `fetch`는 Promise를 돌려주고 `await`로 결과를 기다립니다. 요청 직전 로딩 상태로 스피너를 보여 주고, 응답에 따라 성공·빈 상태로 바꿉니다. `fetch`는 403·404에서 에러를 던지지 않아 `response.ok`를 확인해 직접 `throw`했고, `try/catch`에서 에러 상태로 바꿔 원인과 다시 시도 버튼을 보여 줍니다. 화면은 상태를 보고 렌더 함수가 그립니다.

### 8-6. 이벤트 → 상태 변경 → DOM 업데이트
> 모든 기능을 세 단계로 나눴습니다. 이벤트 핸들러는 상태 객체만 바꾸고, render 함수가 상태를 보고 화면을 그립니다. 다크 모드는 클릭 → `state.theme` 변경·저장 → `renderTheme()`이고, 새로고침 때도 같은 render를 거쳐 결과가 항상 같습니다. 이렇게 하면 화면이 항상 상태를 따라가 어긋나지 않습니다. React는 상태가 바뀌면 자동으로 다시 그려 주는데, 지금 직접 호출한 render를 React가 대신 해 주는 것이라 이 흐름이 React의 기초입니다.

### 8-7. 자주 나올 수 있는 추가 질문
| 질문 | 핵심 답 |
|---|---|
| `defer`는 왜? | HTML을 다 읽은 뒤 실행 → `querySelector`가 `null`이 되지 않음. 다운로드는 동시에 진행해 빠름 |
| `var`는 왜 금지? | 재선언 허용, 블록 무시, 호이스팅으로 버그를 숨김. 기본 `const`, 재할당 시 `let` |
| 상태가 바뀌는데 왜 `const`? | `const`는 재할당만 막고 객체 내부 값 변경은 허용 |
| `textContent` vs `innerHTML` | 글자만 vs 태그 해석. 외부 데이터는 `escapeHTML` 후 `innerHTML` |
| 클래스로 스타일을 바꾸는 이유 | JS는 상태 표시, CSS가 모습 결정. transition 적용, 유지보수 쉬움 |
| `preventDefault` | 폼 새로고침, 앵커 순간 이동 같은 기본 동작 막기 |
| 이벤트 위임 | 나중에 생기는 요소는 항상 있는 부모에 이벤트를 걸고 `closest()`로 확인 |
| Intersection Observer를 쓴 이유 | scroll 이벤트로 매번 계산하는 것보다 가볍고 간단 |
| localStorage 범위 | 같은 사이트·같은 브라우저에서만, 직접 지우기 전까지 유지 |
| `reveal`을 JS로 붙인 이유 | JS 실패 시 섹션이 투명한 채로 남지 않게 |

---

## 9. 용어 정리

| 용어 | 뜻 |
|---|---|
| Hero | 사이트 첫 화면의 큰 영역 (이름, 한 줄 소개, CTA 버튼) |
| CTA | Call To Action, 다음 행동을 유도하는 버튼 |
| 햄버거 메뉴 | 모바일에서 메뉴를 숨겨 두고 ☰ 버튼으로 여닫는 방식 |
| DOM | 브라우저가 HTML을 읽어 만든, JS가 다룰 수 있는 객체 트리 |
| 시맨틱 태그 | 이름이 곧 역할인 태그 (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| 모바일 퍼스트 | 기본 CSS를 모바일 기준으로 쓰고 `min-width`로 큰 화면을 덮어씀 |
| CSS 변수 | `--이름: 값`으로 정의하고 `var(--이름)`으로 사용 |
| hover / transition / box-shadow | 마우스 올림 상태 / 부드러운 변화 / 그림자 |
| 이벤트 | 클릭·스크롤·입력·제출 등 브라우저에서 일어나는 일 |
| 기본 동작 | 폼 제출 시 새로고침, 앵커 클릭 시 순간 이동 등 |
| 이벤트 위임 / 버블링 | 이벤트가 부모로 전달되는 성질을 이용해 부모에 한 번만 연결 |
| 상태(state) | 화면이 어떤 모습이어야 하는지 결정하는 데이터 |
| 렌더링 | 상태를 보고 화면을 그리는 것 |
| API / JSON | 프로그램끼리 데이터를 주고받는 창구 / 그 데이터 형식 |
| 동기 / 비동기 | 끝날 때까지 기다림 / 기다리는 동안 다른 일을 계속함 |
| Promise | 나중에 결과를 주겠다는 약속 (pending / fulfilled / rejected) |
| 레이트 리밋 | 요청 횟수 제한 (GitHub 비인증 시간당 60회, 초과 시 403) |
| XSS | 외부 데이터에 섞인 코드가 실행되는 공격 → `escapeHTML`로 방지 |
| localStorage | 브라우저 안의 작은 저장소, 새로고침·재접속 후에도 유지 |
| Intersection Observer | 요소가 화면에 들어오는지 알려 주는 브라우저 기능 |
| threshold | 요소가 몇 % 보일 때 알릴지 (0.2 = 20%) |
| `prefers-color-scheme` | OS의 다크/라이트 설정을 읽는 미디어 쿼리 |
| Live Server | 로컬 웹 서버 + 자동 새로고침 VS Code 확장 |
| GitHub Pages | GitHub 저장소를 무료 웹사이트로 배포하는 기능 |
