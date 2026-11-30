$(document).ready(function(){

    // 서비스 안내: 스크롤하면 차례로 등장
    // 불릿(li)과 배너 안 문장(p)은 한 줄씩 시차를 두고 나타남
    const items = document.querySelectorAll(
        ".page_title, .sv_item h4, .sv_item li, .sv_banner, .sv_banner p"
    );

    items.forEach(function (el) {
        el.classList.add("reveal");

        if (el.tagName === "LI") {
            // 같은 ul 안에서 한 줄씩 0.08초 간격
            const idx = Array.prototype.indexOf.call(el.parentNode.children, el);
            el.style.transitionDelay = (idx * 0.08) + "s";
        }
        if (el.tagName === "P") {
            // 배너 안 문장은 0.25초 간격으로 한 줄씩
            const idx = Array.prototype.indexOf.call(el.parentNode.children, el);
            el.style.transitionDelay = (0.2 + idx * 0.25) + "s";
        }
    });

    const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("on");
                io.unobserve(entry.target);   // 한 번만 재생
            }
        });
    }, { threshold: 0.15 });

    items.forEach(function (el) { io.observe(el); });

});//선언종료