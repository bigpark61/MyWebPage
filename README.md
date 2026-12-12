# 박경부 포트폴리오 (MyWebPage)

> AI 시대, 일하는 방식을 바꾸는 기술을 배우고 직접 만들어 봅니다.

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**로 처음부터 만든 반응형 포트폴리오 웹사이트입니다. 이노베이션 아카데미 올인원 과정 **AI/SW 도구학습 (AI/SW Basic)** 미션 결과물입니다.

## 🔗 배포 URL

**https://bigpark61.github.io/MyWebPage/**

## 🛠 사용 기술

|구분|내용|
|---|---|
|HTML5|시맨틱 마크업 (`header`, `nav`, `main`, `section`, `article`, `footer`)|
|CSS3|CSS 변수, Flexbox, Grid, 미디어 쿼리(모바일 퍼스트), transition, keyframes|
|JavaScript (ES6+)|DOM 조작, 이벤트, `fetch` + `async/await`, Intersection Observer, localStorage|
|외부 서비스|GitHub REST API, Formspree|
|개발 환경|VS Code + Live Server, Git / GitHub, GitHub Pages|

React, Vue, jQuery, Bootstrap, Tailwind 등 **외부 라이브러리는 사용하지 않았습니다.**

## ✨ 주요 기능

### 반응형 레이아웃

- 모바일 퍼스트로 작성, 브레이크포인트 **768px**(태블릿) / **1024px**(데스크톱)
- 네비게이션은 **Flexbox**, 프로젝트 카드는 **Grid** (`repeat(auto-fit, minmax(260px, 1fr))`)
- 모바일에서는 메뉴를 숨기고 햄버거 버튼 표시

### 인터랙션

|기능|설명|
|---|---|
|햄버거 메뉴|모바일에서 클릭 시 메뉴 열기/닫기 (☰ ↔ ✕)|
|부드러운 스크롤|메뉴 클릭 시 해당 섹션으로 부드럽게 이동, 모바일 메뉴 자동 닫힘|
|스크롤 탑 버튼|일정 위치 이상 스크롤하면 표시, 클릭 시 맨 위로|
|네비게이션 배경 변경|스크롤 시 헤더에 배경과 그림자|
|다크 모드|토글 버튼으로 전환, localStorage에 저장되어 새로고침 후에도 유지|
|스크롤 애니메이션|섹션이 화면에 들어오면 아래에서 떠오르며 등장 (Intersection Observer)|
|hover 효과|버튼·카드에 hover + transition, 카드에 box-shadow|

### GitHub API 연동

- `https://api.github.com/users/bigpark61/repos`에서 저장소 목록을 받아 Projects 섹션에 카드로 렌더링
- 상태별 UI

|상태|화면|
|---|---|
|로딩|스피너 + "프로젝트를 불러오는 중..."|
|성공|저장소 카드 리스트|
|에러|"프로젝트를 불러올 수 없습니다." + 원인 + [다시 시도]|
|빈 상태|"표시할 프로젝트가 없습니다."|

- 403(요청 한도 초과), 404(사용자 없음), 네트워크 오류를 구분해 안내
- 포크한 저장소 제외, 최근 수정 순 정렬
- 외부 데이터는 특수문자 처리 후 렌더링 (XSS 방지)

### 문의 폼

- 이름 / 이메일 / 메시지 필수값 검증, 이메일 형식 검증
- 에러 메시지를 입력 필드 바로 아래에 표시, 수정하면 즉시 사라짐
- `event.preventDefault()`로 새로고침 없이 처리 후 성공 메시지 표시
- Formspree로 실제 이메일 전송 (전송 중 버튼 비활성화, 실패 시 안내)

## 📐 인터랙션 기준값

|기능|기준값|위치|
|---|---|---|
|스크롤 탑 버튼 표시|**300px**|`js/main.js` `SCROLL_TOP_THRESHOLD`|
|네비게이션 배경 변경|**60px**|`js/main.js` `NAV_SCROLL_THRESHOLD`|
|스크롤 애니메이션 threshold|**0.2** (섹션의 20%가 보이면 시작)|`js/main.js` `REVEAL_THRESHOLD`|
|타이핑 효과 속도|**80ms / 글자**|`js/main.js` `TYPING_SPEED`|

## 🔄 상태 관리 패턴: 이벤트 → 상태 변경 → 화면 업데이트

이벤트 핸들러는 **상태만 변경**하고, 화면은 **render 함수가 상태를 보고 그리도록** 분리했습니다.

|기능|이벤트|상태 변경|화면 업데이트|
|---|---|---|---|
|다크 모드|토글 버튼 `click`|`state.theme` (+ localStorage)|`renderTheme()` → `data-theme`, 아이콘|
|GitHub API|페이지 로드, 다시 시도 `click`|`projectState.status`|`renderProjects()` → 스피너 / 카드 / 에러 / 빈 메시지|
|폼 검증·전송|`submit`, `input`|`formState.errors`, `isSending`, `sendError`|`renderFormErrors()`, `renderFormStatus()`|
|언어 필터|필터 버튼 `click`|`projectState.filter`|`renderProjectSection()`|
|햄버거 메뉴|햄버거 `click`|`state.isMenuOpen`|`renderMenu()` → `.active`|

## 🎁 보너스 과제

- [x] **1. 프로젝트 필터링** — 언어별 필터 버튼, `array.filter()`로 API 재호출 없이 목록 변경
- [x] **2. 타이핑 효과** — Hero 소개 문장이 한 글자씩 등장 (움직임 줄이기 설정 시 즉시 표시)
- [x] **3. 폼 실제 전송** — Formspree를 라이브러리 없이 `fetch`로 연동 (`js/main.js` `FORMSPREE_ENDPOINT`)
- [x] **4. 시스템 다크 모드 감지** — 처음 방문 시 `prefers-color-scheme`으로 OS 설정을 따르고, 직접 선택하면 그 값이 우선

## 📸 스크린샷

|데스크톱|모바일|다크 모드|
|---|---|---|
|[데스크톱](https://claude.ai/chat/images/screenshots/desktop.png)|[모바일](https://claude.ai/chat/images/screenshots/mobile.png)|[다크 모드](https://claude.ai/chat/images/screenshots/dark.png)|

### Projects 상태별 UI

|로딩|성공|에러|빈 상태|
|---|---|---|---|
|[로딩](https://claude.ai/chat/images/screenshots/state-loading.png)|[성공](https://claude.ai/chat/images/screenshots/state-success.png)|[에러](https://claude.ai/chat/images/screenshots/state-error.png)|[빈 상태](https://claude.ai/chat/images/screenshots/state-empty.png)|

### 문의 폼

|유효성 검사 에러|전송 성공|
|---|---|
|[폼 에러](https://claude.ai/chat/images/screenshots/form-error.png)|[폼 성공](https://claude.ai/chat/images/screenshots/form-success.png)|

## 📁 폴더 구조

```
MyWebPage/
├─ index.html          # 메인 페이지 (시맨틱 마크업)
├─ README.md
├─ css/
│  └─ style.css        # CSS 변수, 다크 모드, 반응형, 애니메이션
├─ js/
│  └─ main.js          # 상태·렌더·이벤트, 폼 검증, GitHub API, 타이핑 효과
└─ images/
   ├─ profile.jpg      # 프로필 사진
   └─ screenshots/     # README용 스크린샷
```

## ▶️ 로컬에서 실행하기

```bash
git clone https://github.com/bigpark61/MyWebPage.git
cd MyWebPage
code .
```

VS Code에서 `index.html`을 우클릭 → **Open with Live Server**

## ⚠️ 참고 사항

- GitHub API는 인증 없이 **시간당 60회**까지 호출할 수 있습니다. 짧은 시간에 반복해서 새로고침하면 에러 화면이 표시되며, 잠시 후 [다시 시도]로 복구됩니다.
- 최신 Chrome 브라우저 기준으로 개발·테스트했습니다.