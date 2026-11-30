// ==========================================================
// 공통 헤더 메뉴 동작 (서브페이지용 / 순수 JS, 라이브러리 불필요)
//  - 모바일(768px 이하): 햄버거 버튼으로 메뉴 열기/닫기
//  - 태블릿(769~1024px): 호버가 없으므로 첫 탭 = 서브메뉴 열기, 두 번째 탭 = 이동
//  ※ 메인페이지(index.html)는 js/script.js 안에 같은 기능이 이미 있으므로
//    이 파일을 같이 불러오면 중복 동작합니다. 서브페이지에서만 불러오세요.
// ==========================================================
document.addEventListener("DOMContentLoaded", function () {
    const header = document.querySelector("header");
    if (!header) return;

    const btn = header.querySelector(".menu_btn");
    const topItems = header.querySelectorAll(".menu > li");
    const topLinks = header.querySelectorAll(".menu > li > a");

    // CSS 미디어쿼리와 같은 기준(스크롤바 포함 너비)
    const isTablet = () => window.innerWidth > 768 && window.innerWidth <= 1024;

    function setOpen(open) {
        header.classList.toggle("open", open);
        if (btn) {
            btn.setAttribute("aria-expanded", open ? "true" : "false");
            btn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
        }
    }

    function closeSubMenus() {
        topItems.forEach(li => li.classList.remove("on"));
    }

    // 햄버거 버튼
    if (btn) {
        btn.addEventListener("click", function () {
            setOpen(!header.classList.contains("open"));
        });
    }

    // 모든 메뉴 링크를 누르면 모바일 메뉴 닫기
    header.querySelectorAll(".menu a").forEach(a => {
        a.addEventListener("click", function () {
            setOpen(false);
        });
    });

    // 태블릿: 첫 탭에는 서브메뉴만 열고 이동은 막기
    topLinks.forEach(a => {
        a.addEventListener("click", function (e) {
            if (!isTablet()) return;
            const li = a.parentElement;
            if (!li.classList.contains("on")) {
                e.preventDefault();
                closeSubMenus();
                li.classList.add("on");
            }
        });
    });

    // 메뉴 바깥을 누르면 서브메뉴 닫기
    document.addEventListener("click", function (e) {
        if (!e.target.closest("header .menu")) closeSubMenus();
    });

    // 화면 크기가 바뀌면 상태 초기화
    window.addEventListener("resize", function () {
        closeSubMenus();
        if (window.innerWidth > 768) setOpen(false);
    });
});
