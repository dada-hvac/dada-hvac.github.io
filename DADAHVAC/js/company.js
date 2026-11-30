$(document).ready(function(){

    // 인사말: 제목, 본문이 스크롤하면 차례로 등장
    const items = document.querySelectorAll(".sub_title, .greet_head, .greet_body p");

    items.forEach(function (el) { el.classList.add("reveal"); });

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