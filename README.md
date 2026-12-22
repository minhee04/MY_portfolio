# MINHEE.DEV | 개인 포트폴리오

## 1. 프로젝트 소개

코디세이 본과정의 AI/SW 기초 - 웹 기초 및 프론트엔드 미션으로 제작한 반응형 개인 포트폴리오 웹사이트입니다.

외부 프론트엔드 라이브러리 없이 순수 HTML, CSS, JavaScript를 사용하여 웹의 구조, 반응형 레이아웃, DOM 조작, 이벤트 처리, 비동기 통신 및 상태 관리의 기본 원리를 학습하는 것을 목표로 제작했습니다.

## 2. 배포 주소

- GitHub Repository: https://github.com/minhee04/MY_portfolio
- GitHub Pages: https://minhee04.github.io/MY_portfolio/

## 3. 사용 기술

| 구분 | 기술 |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (ES6+) |
| Layout | Flexbox, Grid, Media Query |
| State Management | JavaScript Object, LocalStorage |
| API | GitHub REST API, Formspree |
| Development | VS Code, Live Server, Chrome DevTools |
| Deployment | Git, GitHub, GitHub Pages |

## 4. 프로젝트 구조

```text
MY_portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── gnd.png
│   ├── screenshot-desktop.png
│   ├── screenshot-mobile.png
│   └── screenshot-dark.png
└── README.md
```

| 파일 | 역할 |
|---|---|
| index.html | 웹페이지 콘텐츠 및 시맨틱 구조 정의 |
| css/style.css | 디자인, 반응형 레이아웃, 테마 및 애니메이션 구현 |
| js/main.js | DOM 조작, 이벤트 처리, 상태 관리 및 API 통신 |
| images/ | 프로필 이미지 및 결과 화면 관리 |
| README.md | 프로젝트 소개 및 설계·구현 방식 설명 |

HTML의 link 태그와 script 태그를 통해 외부 CSS 및 JavaScript 파일을 연결했습니다.

script에는 defer 속성을 적용하여 HTML 파싱이 완료된 후 JavaScript가 실행되도록 구성했습니다.

## 5. 주요 기능

### 필수 기능

- 모바일 퍼스트 반응형 레이아웃
- 햄버거 메뉴 토글
- 부드러운 스크롤
- 스크롤 위치에 따른 헤더 스타일 변경
- 맨 위로 이동 버튼
- Intersection Observer 기반 스크롤 애니메이션
- 다크 모드 및 LocalStorage를 이용한 테마 유지
- 문의 폼 유효성 검사
- GitHub API를 이용한 프로젝트 동적 렌더링
- API 로딩, 성공, 에러, 빈 상태 처리

### 보너스 기능

- 프로젝트 언어별 필터링
- Hero 타이핑 애니메이션
- 시스템 다크 모드 자동 감지
- Formspree를 이용한 실제 문의 메시지 전송

## 6. 설계 및 구현 의도

### 6-1. 시맨틱 HTML 구조

모든 영역을 div로 구성하는 대신 각 영역의 의미와 역할에 맞는 시맨틱 태그를 사용했습니다.

이를 통해 문서 구조를 명확하게 구분하고, 코드의 가독성과 유지보수성을 높이며, 검색 엔진 및 화면 낭독기가 웹페이지의 구조를 이해하기 쉽도록 구성했습니다.

| 태그 | 적용 및 선택 이유 |
|---|---|
| header | 로고와 상단 메뉴를 포함하는 머리말 영역을 구분하기 위해 사용했습니다. |
| nav | 페이지 내 각 섹션으로 이동하는 네비게이션 링크를 묶기 위해 사용했습니다. |
| main | 포트폴리오의 핵심 콘텐츠를 하나의 본문 영역으로 구분하기 위해 사용했습니다. |
| section | Hero, About, Skills, Projects, Contact를 주제별로 구분하기 위해 사용했습니다. |
| article | 개별 GitHub 프로젝트를 독립적인 콘텐츠로 표현하기 위해 사용했습니다. |
| footer | 저작권과 소셜 링크를 본문과 분리하기 위해 사용했습니다. |

별도의 의미가 필요하지 않고 요소를 묶거나 스타일링해야 하는 경우에는 div를 사용했습니다.

이미지에는 alt 속성을 지정했으며, 문의 폼에서는 label의 for와 입력 요소의 id를 연결하여 접근성을 고려했습니다.

### 6-2. Flexbox와 Grid 선택 이유

Flexbox는 주로 한 방향으로 요소를 배치하고 정렬하는 1차원 레이아웃에 적합하며, Grid는 행과 열을 동시에 관리하는 2차원 레이아웃에 적합합니다.

각 영역의 배치 목적에 따라 다음과 같이 구분하여 사용했습니다.

| 영역 | 레이아웃 | 선택 이유 |
|---|---|---|
| Navigation | Flexbox | 로고와 메뉴를 가로로 배치하고 양 끝에 정렬하기 위해 사용했습니다. |
| Hero | Flexbox | 인사말, 소개 문구 및 CTA 버튼을 세로로 배치하기 위해 사용했습니다. |
| About | Flexbox | 모바일에서는 세로, 태블릿 이상에서는 가로로 배치하기 위해 사용했습니다. |
| Skills | Flexbox | 기술 스택을 가로로 나열하고 공간이 부족할 때 자동으로 줄바꿈하기 위해 사용했습니다. |
| Projects | Grid | 화면 너비에 따라 프로젝트 카드의 열 개수를 자동 조절하기 위해 사용했습니다. |
| Contact | Flexbox | 입력 요소를 세로 방향으로 일관되게 배치하기 위해 사용했습니다. |

Navigation에는 justify-content: space-between과 align-items: center를 사용하여 로고와 메뉴를 정렬했습니다.

Projects에서는 repeat(auto-fit, minmax(260px, 1fr))를 사용하여 사용 가능한 화면 너비에 따라 카드 개수가 자동으로 변경되도록 구현했습니다.

### 6-3. 모바일 퍼스트 반응형 디자인

모바일 환경은 데스크톱보다 화면 공간이 제한적이므로 작은 화면에서 필요한 콘텐츠와 기능을 먼저 구성했습니다.

이후 화면 너비가 커질 때 필요한 스타일을 추가하는 모바일 퍼스트 방식을 적용하여 불필요한 CSS 덮어쓰기를 줄이고 유지보수성을 높였습니다.

viewport 메타 태그를 사용하여 모바일 기기의 실제 화면 너비를 기준으로 웹페이지를 표시하도록 설정했습니다.

| 화면 크기 | 적용 방식 |
|---|---|
| 768px 미만 | 모바일 기본 스타일, 햄버거 메뉴, 세로 레이아웃 |
| 768px 이상 | 가로 네비게이션, About 영역 가로 배치 |
| 1024px 이상 | Hero 제목 크기 확대, 섹션 여백 확장 |

### 6-4. CSS 변수 활용

CSS의 :root에 색상, 폰트, 간격, 테두리 반경 및 그림자 등의 공통 변수를 정의했습니다.

- --color-primary: 로고, 버튼, 프로젝트 링크의 포인트 색상
- --color-bg: 웹페이지 배경색
- --color-text: 기본 글자색
- --color-card: 프로젝트 카드와 기술 스택 배경색
- --font-main: 전체 웹페이지 폰트
- --space-s, --space-m, --space-l: 공통 간격

공통 스타일을 변수로 관리하여 디자인 변경 시 여러 요소의 값을 개별적으로 수정할 필요가 없도록 구성했습니다.

다크 모드에서는 [data-theme="dark"]를 통해 동일한 CSS 변수의 값을 변경하여 전체 화면의 색상을 일관되게 전환합니다.

### 6-5. DOM 조작 및 이벤트 리스너

querySelector와 querySelectorAll을 사용하여 필요한 HTML 요소를 선택하고, addEventListener를 통해 사용자 이벤트를 연결했습니다.

인라인 onclick 속성을 사용하지 않은 이유는 HTML의 구조와 JavaScript의 동작을 분리하여 가독성과 유지보수성을 높이기 위해서입니다.

또한 하나의 요소에 여러 이벤트 리스너를 등록할 수 있어 기능 확장에 유리합니다.

GitHub API 재시도 버튼과 프로젝트 필터 버튼처럼 동적으로 생성되는 요소는 부모 요소에 이벤트 리스너를 등록하는 이벤트 위임 방식을 사용했습니다.

## 7. 기능 구현 및 작동 원리

### 7-1. 인터랙션

| 기능 | 실행 조건 | 동작 및 종료 조건 |
|---|---|---|
| 햄버거 메뉴 | 버튼 클릭 | active 클래스를 토글하며, 다시 클릭하거나 메뉴 선택 시 닫힘 |
| 부드러운 스크롤 | 앵커 링크 클릭 | 기본 이동을 방지하고 scrollIntoView()로 해당 위치 이동 |
| 헤더 스타일 변경 | 스크롤 60px 이상 | scrolled 클래스 추가, 60px 미만이면 제거 |
| 맨 위로 이동 버튼 | 스크롤 300px 이상 | show 클래스 추가, 버튼 클릭 시 페이지 상단 이동 |
| 스크롤 애니메이션 | Intersection Observer threshold 0.2 | show 클래스 추가, 한 번 나타난 뒤 감시 종료 |
| 타이핑 효과 | 페이지 접속 | setTimeout()으로 글자를 순차 출력하고 완료 시 커서 제거 |

### 7-2. 다크 모드 및 상태 유지

LocalStorage를 이용하여 사용자의 테마 설정을 저장하고 새로고침 후에도 유지하도록 구현했습니다.

초기 테마는 저장된 사용자 설정을 우선 사용하며, 저장된 값이 없을 경우 prefers-color-scheme을 이용하여 시스템 테마를 감지합니다.

다크 모드 버튼 클릭 시 다음과 같은 흐름으로 동작합니다.

1. addEventListener로 클릭 이벤트 감지
2. theme 변수의 값을 light 또는 dark로 변경
3. localStorage.setItem()으로 변경된 상태 저장
4. renderTheme() 함수 호출
5. HTML의 data-theme 속성 및 버튼 문구 변경
6. CSS 변수를 통해 전체 화면 스타일 업데이트

새로고침 시 localStorage.getItem()으로 저장된 테마를 가져오고 renderTheme()을 실행하므로 기존 설정이 복원됩니다.

사용자가 직접 선택한 테마가 없으면 시스템 테마 변경 시 웹사이트 테마도 자동으로 변경됩니다.

### 7-3. GitHub API 연동

GitHub REST API에서 공개 저장소 데이터를 비동기적으로 가져오고, 이를 Projects 섹션의 카드 목록으로 변환하여 화면에 표시합니다.

API 엔드포인트:

```text
https://api.github.com/users/minhee04/repos
```

fetch와 async/await를 사용하여 데이터를 요청하며, response.ok를 통해 HTTP 응답의 성공 여부를 확인합니다.

요청 실패 시 throw로 오류를 발생시키고 try/catch를 통해 예외를 처리하여 에러 상태를 렌더링합니다.

#### API 상태별 UI

| 상태 | 발생 조건 | 화면 표시 |
|---|---|---|
| loading | API 요청 시작 | 로딩 스피너 및 로딩 안내 문구 |
| success | 저장소 데이터 조회 성공 | 프로젝트 카드 목록 |
| error | 네트워크 또는 API 요청 실패, 데이터 처리 오류 | 오류 메시지 및 다시 시도 버튼 |
| empty | 표시할 저장소 데이터가 없는 경우 | 빈 상태 안내 문구 |

GitHub API 호출 제한으로 인해 403 응답이 발생하는 경우에도 사용자에게 오류 메시지 및 재시도 버튼이 표시되도록 구현했습니다.

한 번에 최대 100개의 공개 저장소 데이터를 요청하며, 포크한 저장소는 표시 대상에서 제외했습니다.

### 7-4. 상태 관리 및 프로젝트 필터링

사용자 이벤트 → 상태 변경 → 화면 업데이트 패턴을 적용했습니다.

프로젝트의 상태 정보를 projectState 객체에 중앙화하여 관리합니다.

- status: API 요청 및 렌더링 상태
- repos: GitHub 저장소 데이터
- filter: 현재 선택한 프로젝트 언어

setProjectState() 함수로 상태를 변경하고 renderProjects()를 호출하여 변경된 상태를 화면에 반영합니다.

상태 갱신 지점을 하나로 통합하면 서로 다른 이벤트에서 화면을 직접 변경하는 중복 코드를 줄일 수 있고, 상태에 따른 화면 결과를 예측하기 쉬워 유지보수성이 향상됩니다.

프로젝트 필터링 기능은 다음 순서로 실행됩니다.

1. 사용자가 언어별 필터 버튼 클릭
2. projectState의 filter 상태 변경
3. filter()를 통해 선택한 언어의 저장소 추출
4. map()으로 저장소 데이터를 HTML 카드로 변환
5. innerHTML로 프로젝트 목록 업데이트

기존 저장소 데이터를 재사용하므로 필터 버튼을 클릭할 때마다 GitHub API를 다시 호출하지 않습니다.

### 7-5. ES6+ 문법과 배열 메서드

| 문법 | 사용 목적 |
|---|---|
| const, let | 변수 재할당 여부에 따라 선언 방식 구분 |
| 화살표 함수 | 이벤트 핸들러 및 데이터 처리 함수를 간결하게 작성 |
| 구조분해 할당 | 프로젝트 객체 및 상태 객체에서 필요한 속성 추출 |
| 템플릿 리터럴 | GitHub 데이터를 HTML 문자열에 동적으로 삽입 |
| 전개 연산자 | 기존 프로젝트 상태와 변경된 상태 병합 |
| forEach() | 메뉴 이벤트 등록 및 스크롤 감시 대상 순회 |
| filter() | 포크 저장소 제외 및 언어별 프로젝트 선택 |
| map() | 저장소 데이터를 프로젝트 카드 HTML로 변환 |
| join() | 생성된 HTML 문자열 배열 연결 |
| every() | 모든 폼 입력 요소의 유효성 검사 결과 확인 |
| Set | 중복된 프로젝트 언어 제거 |

filter()는 표시할 데이터를 선택하는 단계에 사용하고, map()은 선택된 데이터를 HTML 요소로 변환하는 렌더링 단계에 사용했습니다.

### 7-6. 폼 유효성 검사 및 메시지 전송

Contact 폼에는 이름, 이메일, 메시지 입력 항목이 존재하며 JavaScript를 이용하여 필수 입력값과 이메일 형식을 검사합니다.

| 입력 항목 | 검증 기준 |
|---|---|
| 이름 | 빈 문자열 또는 공백만 입력할 수 없음 |
| 이메일 | 필수 입력 및 정규식을 이용한 이메일 형식 검사 |
| 메시지 | 빈 문자열 또는 공백만 입력할 수 없음 |

trim()을 이용하여 공백을 제거한 후 필수값을 검사하며, 이메일은 정규식의 test() 메서드를 사용하여 형식을 확인합니다.

input 이벤트가 발생할 때마다 해당 입력 항목을 검사하고, 오류가 발생하면 입력 요소 근처에 오류 메시지를 표시하며 invalid 클래스를 추가합니다.

submit 이벤트에서는 event.preventDefault()로 브라우저의 기본 제출을 방지하고 모든 입력값을 검사합니다.

모든 입력값이 유효한 경우에만 fetch()와 FormData를 사용하여 Formspree API에 데이터를 전송합니다.

전송 요청 중에는 제출 버튼을 비활성화하여 중복 제출을 방지합니다. 전송 성공 시 성공 메시지를 표시하고 폼을 초기화하며, 전송 실패 시 오류 안내 문구를 표시합니다.

## 8. 구현 기준값

| 항목 | 설정값 |
|---|---|
| 태블릿 브레이크포인트 | 768px |
| 데스크톱 브레이크포인트 | 1024px |
| 헤더 스타일 변경 | 스크롤 60px 이상 |
| 맨 위로 이동 버튼 표시 | 스크롤 300px 이상 |
| 스크롤 애니메이션 threshold | 0.2 |
| Hero 타이핑 애니메이션 속도 | 100ms |

## 9. 실행 방법

1. GitHub 저장소 클론

```bash
git clone https://github.com/minhee04/MY_portfolio.git
```

2. VS Code에서 MY_portfolio 폴더 열기
3. Live Server 확장 프로그램 설치
4. index.html을 우클릭하여 Open with Live Server 실행
5. Chrome 개발자 도구를 이용하여 반응형 화면 및 기능 확인

별도의 패키지 설치 및 빌드 과정 없이 실행할 수 있습니다.

## 10. 스크린샷

### Desktop

![Desktop](images/screenshot-desktop.png)

### Mobile

![Mobile](images/screenshot-mobile.png)

### Dark Mode

![Dark Mode](images/screenshot-dark.png)

## 11. 제작자

박민희