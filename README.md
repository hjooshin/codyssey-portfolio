
# INSPIRE LAB. | Personal Portfolio

## 1. 프로젝트 소개

기술과 사람, 예술을 연결하는 기획자 신향주의
개인 포트폴리오 웹사이트입니다.

코디세이 본과정 미션으로 제작하였으며,
외부 라이브러리 없이 순수 HTML, CSS,
JavaScript를 사용하여 구현했습니다.

## 2. 프로젝트 목표

- HTML 시맨틱 마크업 이해
- CSS 반응형 레이아웃 구현
- JavaScript DOM 조작 및 이벤트 처리
- GitHub API를 활용한 비동기 데이터 처리
- 이벤트 → 상태 변경 → 화면 업데이트 이해

## 3. 사용 기술

- HTML5
- CSS3
- JavaScript (ES6+)
- GitHub REST API
- Git & GitHub
- VS Code & Live Server

## 4. 주요 기능

### 반응형 웹사이트

- Mobile First 디자인
- 모바일, 태블릿, 데스크톱 지원
- Flexbox 및 Grid 활용
- 브레이크포인트: 768px, 1024px

### 사용자 인터랙션

- 햄버거 메뉴 열기 및 닫기
- 부드러운 스크롤
- 스크롤 탑 버튼
- 네비게이션 스타일 변경
- Intersection Observer 스크롤 애니메이션

### 다크 모드

- 라이트 모드와 다크 모드 전환
- CSS 변수를 활용한 테마 변경
- localStorage를 활용한 테마 설정 유지

### 문의 폼

- 이름, 이메일, 메시지 필수값 검사
- 이메일 형식 검사
- 실시간 오류 메시지 표시
- 입력값 검증 성공 메시지 표시
- 실제 이메일 전송은 구현하지 않음

### GitHub API 연동

- fetch 및 async/await 활용
- 공개 저장소 목록 자동 불러오기
- map을 활용한 프로젝트 카드 생성
- 로딩, 성공, 에러, 빈 상태 처리
- API 오류 시 재시도 기능

## 5. 프로젝트 구조

```text
codyssey-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── profile.png
│   ├── desktop.png
│   ├── mobile.png
│   └── darkmode.png
└── README.md
```

## 6. 주요 설정값

| 항목 | 설정값 |
|---|---|
| 태블릿 브레이크포인트 | 768px |
| 데스크톱 브레이크포인트 | 1024px |
| 네비게이션 스타일 변경 | 60px |
| 스크롤 탑 버튼 표시 | 300px |
| Intersection Observer threshold | 0.2 |
| 애니메이션 시간 | 0.6초 |
| GitHub API 요청 개수 | 최대 100개 |

## 7. 상태 관리 구조

사용자 이벤트 → 상태 변경 → 화면 업데이트

- 다크 모드: currentTheme → renderTheme()
- 문의 폼: formErrors → renderField()
- GitHub API: projectState → renderProjects()

상태를 관리하는 변수와 화면을 변경하는 함수를
분리하여 코드의 가독성을 높였습니다.

## 8. 실행 방법

1. GitHub 저장소를 Clone합니다.
2. VS Code에서 프로젝트 폴더를 엽니다.
3. Live Server 확장 프로그램을 설치합니다.
4. index.html을 Live Server로 실행합니다.

## 9. 실행 화면

### Desktop

![Desktop](images/desktop.png)

### Mobile

![Mobile](images/mobile.png)

### Dark Mode

![Dark Mode](images/darkmode.png)

## 10. 배포 URL

https://github.com/hjooshin/codyssey-portfolio

## 11. 학습 회고

이번 미션을 통해 HTML, CSS, JavaScript가
각각 어떤 역할을 하는지 이해할 수 있었습니다.

특히 사용자의 행동에 따라 상태가 변경되고,
변경된 상태가 실제 화면에 반영되는 과정을
직접 구현하면서 웹의 동작 원리를 학습했습니다.

GitHub API를 연동하면서 비동기 처리와
다양한 데이터 상태를 관리하는 방법도
경험할 수 있었습니다.

이번 프로젝트를 기반으로 React 학습에
도전하고자 합니다.

## 12. Developer

- Name: Hyangjoo Shin
- Brand: INSPIRE LAB.
- Project: Codyssey Portfolio Mission
- Year: 2026


## 13. HTML 시맨틱 태그 설계 기준

시맨틱 태그는 HTML 요소에 의미를 부여하여
코드 가독성, 웹 접근성, 유지보수성을 높이기 위해 사용하였다.

| 태그 | 사용 영역 | 선택 이유 |
|---|---|---|
| header | 상단 헤더 | 웹사이트의 머리말과 공통 탐색 영역을 구분 |
| nav | 네비게이션 | 주요 섹션으로 이동하는 탐색 링크를 명확하게 표현 |
| main | 주요 콘텐츠 | 페이지의 핵심 콘텐츠와 공통 영역을 구분 |
| section | Hero, About, Skills, Projects, Contact | 주제별 콘텐츠를 논리적으로 구분 |
| article | 프로젝트 카드 | 각각의 프로젝트를 독립적인 콘텐츠로 구성 |
| footer | 저작권 및 GitHub 링크 | 페이지 하단의 부가 정보를 구분 |
| div | 레이아웃 그룹 | 별도의 의미가 필요 없는 디자인용 요소에 사용 |

모든 영역을 div로 구성하지 않고 콘텐츠의 역할에
맞는 태그를 선택하였다.

이를 통해 브라우저와 보조 기술이 문서 구조를
쉽게 이해할 수 있도록 설계하였다.


## 14. Flexbox와 Grid 선택 기준

Flexbox는 주로 한 방향의 요소 정렬에 적합한
1차원 레이아웃 방식이다.

Grid는 행과 열을 함께 관리하기 적합한
2차원 레이아웃 방식이다.

### Flexbox 적용 영역

- Navigation: 로고, 메뉴, 버튼을 가로로 정렬
- Hero: 제목과 버튼을 세로 방향으로 배치
- About: 프로필 이미지와 자기소개를 배치
- Skills: 기술 스택을 나열하고 자동 줄바꿈 처리

한 방향의 정렬과 요소 간 간격 조절이 중요하므로
Flexbox를 선택하였다.

### Grid 적용 영역

- Projects: 프로젝트 카드를 행과 열로 배치

auto-fit과 minmax를 사용하여 화면 너비에 따라
카드의 열 개수와 너비가 자동으로 변경되도록 하였다.

카드 목록의 가로·세로 배치를 동시에 관리해야
하므로 Grid를 선택하였다.


## 15. addEventListener 선택 이유

HTML의 인라인 onclick 속성 대신
JavaScript의 addEventListener를 사용하였다.

선택 이유는 다음과 같다.

- HTML의 구조와 JavaScript의 동작을 분리
- 하나의 요소에 여러 이벤트 핸들러 등록 가능
- 이벤트 처리 코드의 재사용 및 유지보수 용이
- 동적으로 생성되는 요소의 이벤트 처리 가능
- 이벤트 위임 패턴으로 확장 가능

### 적용 사례

| 이벤트 | 대상 | 기능 |
|---|---|---|
| click | 햄버거 버튼 | 메뉴 열기 및 닫기 |
| click | 테마 버튼 | 다크 모드 전환 |
| click | 스크롤 탑 버튼 | 페이지 상단 이동 |
| scroll | window | 스크롤 위치 감지 |
| input | 문의 폼 입력 요소 | 실시간 유효성 검사 |
| submit | 문의 폼 | 입력값 검증 및 기본 제출 방지 |

### 이벤트 위임

이벤트 위임은 개별 자식 요소에 이벤트를 등록하는
대신 부모 요소에 이벤트를 등록하는 방식이다.

이벤트 버블링과 event.target을 활용하면
동적으로 생성된 버튼도 처리할 수 있다.

기존 메뉴 및 문의 폼에서는 각 요소에 이벤트를
직접 등록하였다.

프로젝트 언어 필터에서는 부모 요소에 click 이벤트를
등록하는 이벤트 위임 방식으로 확장한다.


## 16. 반응형 브레이크포인트 설계 의도

| 화면 크기 | 설계 의도 |
|---|---|
| 768px 미만 | 모바일 세로 배치, 햄버거 메뉴 사용 |
| 768px 이상 | 태블릿 가로 메뉴, About 가로 배치 |
| 1024px 이상 | 데스크톱 콘텐츠 너비와 여백 확대 |

모바일 퍼스트 방식으로 작은 화면에 필요한
기본 스타일을 먼저 정의하였다.

화면이 커질수록 미디어쿼리를 사용하여
레이아웃과 글자 크기, 여백을 확장하였다.

### 반응형 테스트 기준

- 390px: 모바일 메뉴, 세로 배치 확인
- 767px: 모바일 레이아웃 유지 확인
- 768px: 태블릿 레이아웃 전환 확인
- 1023px: 태블릿 레이아웃 유지 확인
- 1024px: 데스크톱 레이아웃 전환 확인
- 1440px: 최대 콘텐츠 너비와 여백 확인

Chrome 개발자 도구의 Device Toolbar를 사용하여
화면 너비별 레이아웃과 가로 스크롤 발생 여부를
확인하는 방식으로 테스트한다.


## 17. CSS 변수 설계

CSS 변수는 목적에 따라 다음과 같이 구분하였다.

| 변수 그룹 | 대표 변수 | 목적 |
|---|---|---|
| 배경색 | --bg-color, --surface-color | 페이지와 카드 배경 관리 |
| 텍스트 | --text-color, --muted-color | 기본 및 보조 텍스트 색상 |
| 테마 | --primary-color, --hero-color | 주요 버튼과 Hero 색상 |
| 타이포그래피 | --font-main | 공통 글꼴 관리 |
| 간격 | --spacing | 요소 간 간격의 일관성 유지 |
| 레이아웃 | --max-width | 최대 콘텐츠 너비 관리 |
| 시각 효과 | --shadow, --radius | 그림자와 모서리 관리 |
| 애니메이션 | --transition | 화면 전환 시간 관리 |
| 오류 | --error-color | 입력 오류 표시 |

:root에 기본 변수를 선언하고 다크 모드에서는
data-theme 속성을 이용하여 색상 변수를 재정의하였다.

동일한 CSS 변수를 여러 컴포넌트에서 사용하여
테마 변경 시 일관성을 유지하도록 설계하였다.


## 18. JavaScript 기능별 책임 분리

현재 프로젝트는 외부 라이브러리 없이 JavaScript의
기본 동작 원리를 학습하는 것이 목적이므로
main.js 하나의 파일로 구현하였다.

대신 기능별 주석과 함수를 사용하여 책임을 구분하였다.

- Navigation: 메뉴 열기, 닫기, 접근성 관리
- Scroll: 스크롤 위치와 상단 이동 관리
- Theme: 테마 상태 변경 및 화면 렌더링
- Animation: Intersection Observer 관리
- Form: 입력값 검증 및 오류 렌더링
- Projects: API 요청, 상태 관리 및 카드 렌더링

향후 프로젝트 규모가 커지면 기능별 JavaScript
모듈로 분리할 수 있도록 구성하였다.


## 19. 상태 관리 및 확장 방향

현재 상태 관리 구조는 다음과 같다.

- currentTheme: 테마 상태
- formErrors: 입력 필드별 오류 상태
- projectState: API 상태 및 저장소 데이터

상태를 변경하는 로직과 화면을 렌더링하는
함수를 분리하여 동작 흐름을 명확하게 하였다.

현재 객체의 속성을 직접 변경하는 방식을 사용한다.

향후 React 등으로 확장할 경우 객체를 직접 변경하지
않고 새로운 객체를 생성하는 불변성 관리 방식을
적용할 수 있다.

또한 setState와 같은 단일 상태 변경 함수를
도입하여 상태 변경 진입점을 통합하는 방식을
고려할 수 있다.



## 20. 배열 메서드 활용

GitHub API에서 가져온 배열을 처리하기 위해
map, filter, forEach를 활용하였다.

- map: 저장소 데이터를 HTML 카드로 변환
- filter: 선택한 개발 언어의 저장소만 추출
- forEach: 메뉴 및 폼 요소의 이벤트 등록

프로젝트 언어 필터는 GitHub 데이터의 language
속성을 기준으로 동적으로 생성한다.

All 선택 시 전체 프로젝트를 표시하고,
특정 언어 선택 시 filter를 적용한 후
map으로 프로젝트 카드를 렌더링한다.

필터 버튼은 부모 요소에 이벤트를 등록하고
event.target.closest를 활용하는 이벤트 위임
방식으로 구현하였다.

이벤트 → selectedLanguage 상태 변경
→ filter → map → 화면 업데이트


## 21. 시스템 다크 모드 지원

localStorage에 저장된 테마가 있는 경우
사용자가 마지막으로 선택한 테마를 우선 적용한다.

저장된 테마가 없는 경우 matchMedia를 이용해
prefers-color-scheme 시스템 설정을 확인한다.

초기 접속 시 시스템의 다크 모드 선호도를 반영하고
이후 사용자의 선택을 localStorage에 저장한다.


## 22. 웹 접근성 개선

- aria-label을 활용한 버튼 역할 안내
- aria-expanded를 활용한 메뉴 상태 안내
- aria-pressed를 활용한 필터 선택 상태 안내
- Escape 키를 활용한 모바일 메뉴 닫기
- 키보드 메뉴 조작 시 포커스 관리
- 메뉴 외부 클릭 시 자동 닫기
- focus-visible을 활용한 키보드 포커스 표시
- aria-invalid를 활용한 폼 오류 상태 안내
- aria-describedby를 활용한 오류 메시지 연결
- aria-live를 활용한 오류 메시지 변경 안내
- prefers-reduced-motion을 활용한 움직임 최소화


## 23. API 오류 처리 및 재시도 전략

로딩 상태에서는 CSS 스피너와 안내 문구를 표시한다.

AbortController를 사용하여 API 요청이
10초를 초과하면 요청을 취소한다.

| 오류 유형 | 처리 방식 |
|---|---|
| 401 | 인증 오류 안내 |
| 403, 429 | API 접근 제한 안내 |
| 404 | GitHub 사용자 확인 안내 |
| 500번대 | 서버 오류 안내 |
| 네트워크 오류 | 연결 상태 확인 안내 |
| 타임아웃 | 요청 취소 및 재시도 안내 |

오류 발생 시 재시도 버튼을 제공하며,
자동 반복 요청은 수행하지 않는다.

인증되지 않은 GitHub API의 기본 요청 제한인
시간당 60회를 고려하여 불필요한 요청을 방지한다.


## 24. 이미지 및 성능 최적화

프로필 이미지에 loading="lazy" 속성을 적용하여
화면에 가까워졌을 때 이미지를 로딩하도록 하였다.

decoding="async"를 활용하여 이미지 디코딩이
다른 화면 처리 작업을 불필요하게 지연시키지
않도록 설정하였다.

이미지의 width와 height 속성을 명시하여
브라우저에 이미지 크기 정보를 제공하였다.

JavaScript 파일에 defer 속성을 사용하여
HTML 파싱이 끝난 후 스크립트가 실행되도록 하였다.

향후 다양한 해상도의 이미지 파일을 준비하여
srcset 및 WebP 적용을 검토할 수 있다.


## 25. 평가 피드백 반영

1차 평가 결과: PASS 11개 / FAIL 4개

주요 개선 사항:

- 시맨틱 태그 사용 기준 및 선택 이유 문서화
- addEventListener 선택 이유 및 이벤트 위임 설명
- filter 배열 메서드를 활용한 프로젝트 필터 구현
- Flexbox와 Grid 레이아웃 선택 이유 문서화
- 반응형 브레이크포인트별 설계 의도 정리
- 시스템 다크 모드 선호도 반영
- 햄버거 메뉴 키보드 접근성 개선
- API 로딩 스피너 및 타임아웃 처리
- 문의 폼 ARIA 속성 보강
- CSS 변수 그룹 및 기능별 책임 문서화
- 이미지 지연 로딩 적용

