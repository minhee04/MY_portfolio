# MINHEE.DEV | 개인 포트폴리오

## 프로젝트 소개

코디세이 본과정의 웹 기초 및 프론트엔드 미션으로 제작한
반응형 개인 포트폴리오 웹사이트입니다.

외부 프론트엔드 라이브러리 없이 순수 HTML, CSS, JavaScript를 사용하여
웹의 구조, 이벤트 처리, DOM 조작, 비동기 처리 및 상태 관리의
기본 원리를 학습하는 것을 목표로 제작했습니다.

## 배포 주소

https://minhee04.github.io/MY_portfolio/

## 사용 기술

- HTML5
- CSS3 (Flexbox, Grid, CSS Variables, Media Query)
- JavaScript (ES6+, DOM, Fetch API, Async/Await)
- LocalStorage
- Intersection Observer
- GitHub REST API
- Formspree
- GitHub Pages

## 주요 기능

- 모바일 퍼스트 반응형 웹 디자인
- 햄버거 메뉴 토글
- 부드러운 스크롤
- 스크롤 위치에 따른 헤더 스타일 변경
- 맨 위로 이동 버튼
- 스크롤 애니메이션
- 다크 모드 및 테마 설정 저장
- 문의 폼 유효성 검사
- GitHub 저장소 동적 렌더링
- API 로딩, 성공, 에러, 빈 상태 처리

## 보너스 기능

- GitHub 프로젝트 언어별 필터링
- Hero 타이핑 애니메이션
- 시스템 다크 모드 자동 감지
- Formspree를 이용한 실제 문의 메시지 전송

## 구현 기준값

| 항목 | 기준값 |
|---|---|
| 태블릿 브레이크포인트 | 768px |
| 데스크톱 브레이크포인트 | 1024px |
| 헤더 스타일 변경 | 스크롤 60px 이상 |
| 맨 위로 버튼 표시 | 스크롤 300px 이상 |
| Intersection Observer threshold | 0.2 |
| 타이핑 애니메이션 속도 | 100ms |

## 상태 관리

사용자 이벤트 → 상태 변경 → 화면 업데이트 패턴을 적용했습니다.

- 다크 모드: 테마 상태 변경 후 전체 스타일 업데이트
- GitHub API: API 요청 결과에 따라 프로젝트 화면 업데이트
- 프로젝트 필터: 선택한 언어에 따라 프로젝트 목록 업데이트
- 문의 폼: 유효성 검사 결과에 따라 오류 메시지 표시

GitHub 프로젝트는 최대 100개의 공개 저장소 데이터를 요청하며,
포크한 저장소는 표시 대상에서 제외합니다.

## 프로젝트 구조

```text
MY_portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
└── README.md
```

## 실행 방법

저장소를 클론한 후 VS Code에서 프로젝트 폴더를 열고,
Live Server를 이용하여 index.html을 실행합니다.

## 스크린샷

### Desktop

![Desktop](images/screenshot-desktop.png)

### Mobile

![Mobile](images/screenshot-mobile.png)

### Dark Mode

![Dark Mode](images/screenshot-dark.png)

## 제작자

박민희