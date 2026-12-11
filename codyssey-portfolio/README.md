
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
│   ├── profile.jpg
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
