
// =================================
// 1. DOM 요소 선택
// =================================

const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const header = document.querySelector("#header");
const scrollTopBtn = document.querySelector("#scroll-top");


// =================================
// 2. 햄버거 메뉴 열기 / 닫기
// =================================

hamburger.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("active");

    hamburger.textContent = isOpen ? "✕" : "☰";

    hamburger.setAttribute("aria-expanded", isOpen);
    hamburger.setAttribute(
        "aria-label",
        isOpen ? "메뉴 닫기" : "메뉴 열기"
    );

});


// =================================
// 3. 메뉴 클릭 시 자동으로 닫기
// =================================

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        hamburger.textContent = "☰";

        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "메뉴 열기");

    });

});


// =================================
// 4. 스크롤 이벤트 처리
// =================================

const handleScroll = () => {

    const scrollY = window.scrollY;

    // 60px 이상: 헤더 스타일 변경
    if (scrollY >= 60) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

    // 300px 이상: 맨 위로 이동 버튼 표시
    if (scrollY >= 300) {

        scrollTopBtn.classList.add("visible");

    } else {

        scrollTopBtn.classList.remove("visible");

    }

};

window.addEventListener("scroll", handleScroll);

handleScroll();


// =================================
// 5. 맨 위로 이동
// =================================

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =================================
// 6. 연결 확인
// =================================

console.log("JavaScript 인터랙션 연결 성공!");


// =================================
// 7. 다크 모드 및 상태 관리
// =================================

const themeToggle = document.querySelector("#theme-toggle");

// 저장된 테마 불러오기

const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;

let currentTheme =
    localStorage.getItem("theme") ||
    (systemPrefersDark ? "dark" : "light");



// 테마에 따라 화면을 변경하는 함수
const renderTheme = () => {

    document.documentElement.setAttribute(
        "data-theme",
        currentTheme
    );

    themeToggle.textContent =
        currentTheme === "dark" ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        currentTheme === "dark"
            ? "라이트 모드로 전환"
            : "다크 모드로 전환"
    );

};

// 페이지가 처음 열릴 때 테마 적용
renderTheme();

// 테마 버튼 클릭 이벤트
themeToggle.addEventListener("click", () => {

    // 1. 상태 변경
    currentTheme =
        currentTheme === "light" ? "dark" : "light";

    // 2. 변경된 상태 저장
    localStorage.setItem("theme", currentTheme);

    // 3. 화면 업데이트
    renderTheme();

});

console.log("다크 모드 연결 성공!");



// =================================
// 8. 스크롤 애니메이션
// =================================

const revealSections = document.querySelectorAll(".section");

// 애니메이션 클래스 추가
revealSections.forEach((section) => {
    section.classList.add("reveal");
});

// 화면에 요소가 나타나는지 관찰
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            // 한 번 나타난 요소는 관찰 종료
            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.2
});

// 각 섹션 관찰 시작
revealSections.forEach((section) => {
    observer.observe(section);
});

console.log("스크롤 애니메이션 연결 성공!");



// =================================
// 9. 문의 폼 유효성 검사
// =================================

// DOM 요소 선택
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const formStatus = document.querySelector("#form-status");

const formFields = [
    nameInput,
    emailInput,
    messageInput
];


// 입력값의 에러 상태 관리
const formErrors = {
    name: "",
    email: "",
    message: ""
};


// 입력값 검사 함수
const validateField = (field) => {

    const { id, value } = field;
    const trimmedValue = value.trim();

    let error = "";

    if (id === "name" && trimmedValue === "") {

        error = "이름을 입력해주세요.";

    }

    if (id === "email") {

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (trimmedValue === "") {

            error = "이메일을 입력해주세요.";

        } else if (!emailPattern.test(trimmedValue)) {

            error = "올바른 이메일 형식을 입력해주세요.";

        }

    }

    if (id === "message" && trimmedValue === "") {

        error = "메시지를 입력해주세요.";

    }

    // 에러 상태 변경
    formErrors[id] = error;

    return error === "";

};


// 에러 상태를 화면에 표시하는 함수
const renderField = (field) => {

    const errorElement =
        document.querySelector(`#${field.id}-error`);

    const error = formErrors[field.id];

    errorElement.textContent = error;

    if (error) {

        field.classList.add("invalid");
        field.setAttribute("aria-invalid", "true");

    } else {

        field.classList.remove("invalid");
        field.setAttribute("aria-invalid", "false");

    }

    field.setAttribute(
        "aria-describedby",
        `${field.id}-error`
    );

};


// 실시간 입력 이벤트
formFields.forEach((field) => {

    field.addEventListener("input", () => {

        validateField(field);
        renderField(field);

        formStatus.textContent = "";

    });

});


// 폼 제출 이벤트
contactForm.addEventListener("submit", (event) => {

    // 브라우저 기본 제출 동작 방지
    event.preventDefault();

    formStatus.textContent = "";

    let isValid = true;

    // 모든 입력값 검사
    formFields.forEach((field) => {

        const fieldValid = validateField(field);

        renderField(field);

        if (!fieldValid) {

            isValid = false;

        }

    });

    // 모든 입력값이 올바른 경우
    if (isValid) {

        formStatus.textContent =
            "입력값 검증을 완료했습니다. 감사합니다!";

        // 입력 내용 초기화
        contactForm.reset();

    } else {

        formStatus.textContent =
            "입력 내용을 다시 확인해주세요.";

        // 첫 번째 오류 항목으로 이동
        const firstInvalid =
            contactForm.querySelector(".invalid");

        if (firstInvalid) {

            firstInvalid.focus();

        }

    }

});

console.log("문의 폼 유효성 검사 연결 성공!");



// =================================
// 10. GitHub API 연동
// =================================

// 본인의 GitHub 아이디로 변경하기
const githubUsername = "hjooshin";

// DOM 요소 선택
const projectList = document.querySelector("#project-list");
const projectStatus = document.querySelector("#project-status");

// 프로젝트 상태 관리

const projectState = {
    status: "idle",
    repos: [],
    error: "",
    selectedLanguage: "All"
};

const projectFilters =
    document.querySelector("#project-filters");


// 외부 데이터를 안전하게 HTML로 표시
const escapeHTML = (value) => {

    const element = document.createElement("span");

    element.textContent = String(value);

    return element.innerHTML;

};


// 프로젝트 화면 렌더링 함수
const renderProjects = () => {

    const { status, repos, error } = projectState;

    projectList.innerHTML = "";
    projectStatus.innerHTML = "";
    projectFilters.innerHTML = "";

    // 1. 로딩 상태
   
if (status === "loading") {

    projectStatus.innerHTML = `
        <div class="loading-spinner"
             aria-hidden="true"></div>

        <p>프로젝트를 불러오는 중...</p>
    `;

    return;

}


    // 2. 에러 상태
    if (status === "error") {

        projectStatus.innerHTML = `
            <p>프로젝트를 불러올 수 없습니다.</p>
            <p id="api-error"></p>
            <button id="retry-btn" class="btn">
                다시 시도
            </button>
        `;

        document.querySelector("#api-error")
            .textContent = error;

        document.querySelector("#retry-btn")
            .addEventListener("click", fetchProjects);

        return;

    }

    // 3. 빈 상태
    if (status === "empty") {

        projectStatus.textContent =
            "표시할 프로젝트가 없습니다.";

        return;

    }

    // 4. 성공 상태
    
if (status === "success") {

    // 현재 선택한 언어
    const selectedLanguage =
        projectState.selectedLanguage;

    // GitHub 데이터에서 언어 목록 추출
    const languages = ["All", ...new Set(
        repos.map((repo) => repo.language)
            .filter((language) => language !== null)
    )];

    // 언어 필터 버튼 생성
    projectFilters.innerHTML = languages.map((language) => {

        const isActive =
            language === selectedLanguage;

        return `
            <button type="button"
                    class="filter-btn ${isActive ? "active" : ""}"
                    aria-pressed="${isActive}">
                ${escapeHTML(language)}
            </button>
        `;

    }).join("");

    // 선택된 언어에 맞는 프로젝트만 추출
    const filteredRepos = repos.filter((repo) => {

        return selectedLanguage === "All" ||
               repo.language === selectedLanguage;

    });

    projectStatus.textContent =
        `총 ${filteredRepos.length}개의 프로젝트`;

    if (filteredRepos.length === 0) {
        projectStatus.textContent =
            "표시할 프로젝트가 없습니다.";
        return;
    }

    projectList.innerHTML = filteredRepos.map((repo) => {


            const {
                name,
                full_name,
                description,
                language,
                stargazers_count
            } = repo;

            const repoUrl = "https://github.com/" +
                full_name.split("/")
                    .map(encodeURIComponent)
                    .join("/");

            return `
                <article class="project-card">

                    <h3>${escapeHTML(name)}</h3>

                    <p>
                        ${escapeHTML(description || "프로젝트 설명이 없습니다.")}
                    </p>

                    <p>
                        💻 ${escapeHTML(language || "기타")}
                    </p>

                    <p>
                        ⭐ ${escapeHTML(stargazers_count)}
                    </p>

                    <a href="${repoUrl}"
                       class="btn"
                       target="_blank"
                       rel="noopener noreferrer">
                        View on GitHub
                    </a>

                </article>
            `;

        }).join("");

    }

};


// GitHub 데이터 요청 함수

const fetchProjects = async () => {

    projectState.status = "loading";
    projectState.error = "";
    projectState.selectedLanguage = "All";

    renderProjects();

    // 최대 10초 동안 응답 대기
    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
        controller.abort();
    }, 10000);

    try {

        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(githubUsername)}/repos?sort=updated&per_page=100`,
            {
                signal: controller.signal
            }
        );

        if (response.status === 404) {
            throw new Error(
                "GitHub 사용자를 찾을 수 없습니다."
            );
        }

        if (response.status === 403 ||
            response.status === 429) {
            throw new Error(
                "API 접근이 제한되었습니다. 잠시 후 다시 시도해주세요."
            );
        }

        if (response.status === 401) {
            throw new Error(
                "GitHub 인증 오류가 발생했습니다."
            );
        }

        if (response.status >= 500) {
            throw new Error(
                "GitHub 서버 오류입니다. 잠시 후 다시 시도해주세요."
            );
        }

        if (!response.ok) {
            throw new Error(
                `GitHub API 오류: ${response.status}`
            );
        }

        const data = await response.json();

        projectState.repos = data;

        projectState.status =
            data.length === 0 ? "empty" : "success";

    } catch (error) {

        projectState.status = "error";
        projectState.repos = [];

        if (error.name === "AbortError") {

            projectState.error =
                "요청 시간이 초과되었습니다. 다시 시도해주세요.";

        } else if (error instanceof TypeError) {

            projectState.error =
                "네트워크 연결 상태를 확인해주세요.";

        } else {

            projectState.error = error.message;

        }

        console.error(error);

    } finally {

        clearTimeout(timeoutId);

    }

    renderProjects();

};

        // JSON 데이터 변환
       const data = await response.json();

        // 프로젝트 데이터 저장
        projectState.repos = data;

        // 성공 또는 빈 상태 변경
        projectState.status =
            data.length === 0 ? "empty" : "success";

    } catch (error) {

        // 에러 상태 변경
        projectState.status = "error";
        projectState.error = error.message;
        projectState.repos = [];

        console.error(error);

    }

    // 변경된 상태에 따라 화면 업데이트
    renderProjects();

};


// 페이지가 열리면 GitHub 프로젝트 불러오기
fetchProjects();

console.log("GitHub API 연결 코드 실행!");



// =================================
// 11. 프로젝트 언어 필터
// =================================

projectFilters.addEventListener("click", (event) => {

    const button =
        event.target.closest(".filter-btn");

    if (!button) {
        return;
    }

    // 선택한 언어 상태 변경
    projectState.selectedLanguage =
        button.textContent.trim();

    // 변경된 상태에 맞춰 화면 업데이트
    renderProjects();

    // 다시 생성된 버튼에 키보드 포커스 복원
    projectFilters.querySelector(".active")?.focus();

});

console.log("프로젝트 필터 연결 성공!");



// =================================
// 12. 햄버거 메뉴 접근성 개선
// =================================

const closeMobileMenu = (restoreFocus = false) => {

    navMenu.classList.remove("active");

    hamburger.textContent = "☰";

    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "메뉴 열기");

    if (restoreFocus) {
        hamburger.focus();
    }

};

// Escape 키로 메뉴 닫기
document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        navMenu.classList.contains("active")
    ) {
        closeMobileMenu(true);
    }

});

// 메뉴 외부 클릭 시 닫기
document.addEventListener("click", (event) => {

    if (
        navMenu.classList.contains("active") &&
        !navMenu.contains(event.target) &&
        !hamburger.contains(event.target)
    ) {
        closeMobileMenu();
    }

});

// 키보드로 열린 메뉴에 포커스 이동
hamburger.addEventListener("click", (event) => {

    if (
        event.detail === 0 &&
        navMenu.classList.contains("active")
    ) {
        navLinks[0]?.focus();
    }

});

// 데스크톱 크기로 변경될 때 메뉴 초기화
window.matchMedia("(min-width: 768px)")
    .addEventListener("change", (event) => {

        if (event.matches) {
            closeMobileMenu();
        }

    });

