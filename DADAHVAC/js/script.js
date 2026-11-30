// ① 모달 열기/닫기 (ready 바깥)
// HTML의 onclick="toggleModal(true)"에서 직접 부르기 때문에 바깥에 있어야 합니다.
function toggleModal(show) {
    $("#privacyModal").toggleClass("on", show);
}
 
$(document).ready(function(){
 
    gsap.registerPlugin(ScrollTrigger);
 
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".s1",
            start: "top 55%",
            toggleActions: "play none none reverse",
            //markers: true
        }
    });
 
    // 1, 3번째: 위에서 아래로
    tl.from(".s1 ul li:nth-child(odd)", {
        y: -120,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out"
    }, 0);
 
    // 2, 4번째: 아래에서 위로
    tl.from(".s1 ul li:nth-child(even)", {
        y: 120,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out"
    }, 0);
 
    // 이미지, 영상 로드 후 위치 재계산
    $(window).on("load", function () {
        ScrollTrigger.refresh();
    });
 
    // 시공 사례 슬라이드 (반응형: 모바일 1장 / 태블릿 2장 / PC 3장)
    new Swiper(".sigong_swiper", {
        slidesPerView: 1,
        spaceBetween: 15,
        loop: true,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false
        },
        speed: 500,
        navigation: {
            nextEl: ".s3 .swiper-button-next",
            prevEl: ".s3 .swiper-button-prev"
        },
        breakpoints: {
            // 화면 너비가 이 값 "이상"일 때 적용
            600:  { slidesPerView: 2, spaceBetween: 20 },
            1025: { slidesPerView: 3, spaceBetween: 30 }
        }
    });
 
    // ③ 모바일 햄버거 메뉴
    $(".menu_btn").on("click", function () {
        const isOpen = $("header").toggleClass("open").hasClass("open");
        $(this).attr({
            "aria-expanded": isOpen,
            "aria-label": isOpen ? "메뉴 닫기" : "메뉴 열기"
        });
    });
 
    // 메뉴 링크를 누르면 닫기
    $("header .menu a").on("click", function () {
        $("header").removeClass("open");
        $(".menu_btn").attr({ "aria-expanded": false, "aria-label": "메뉴 열기" });
    });
 
    // 태블릿(769~1024px) 터치: 호버가 없으므로 첫 탭 = 서브메뉴 열기, 두 번째 탭 = 이동
    $("header .menu > li > a").on("click", function (e) {
        const w = $(window).width();
        if (w > 768 && w <= 1024) {
            const $li = $(this).parent();
            if (!$li.hasClass("on")) {
                e.preventDefault();
                $li.addClass("on").siblings().removeClass("on");
            }
        }
    });
 
    // 메뉴 바깥을 탭하면 서브메뉴 닫기
    $(document).on("click touchstart", function (e) {
        if (!$(e.target).closest("header .menu").length) {
            $("header .menu > li").removeClass("on");
        }
    });
 
    // 화면 크기가 바뀌면 열린 메뉴 초기화
    $(window).on("resize", function () {
        $("header .menu > li").removeClass("on");
        if ($(window).width() > 768) {
            $("header").removeClass("open");
            $(".menu_btn").attr({ "aria-expanded": false, "aria-label": "메뉴 열기" });
        }
    });
 
    // ② 상담신청 폼 (ready 안쪽)
    //$("#consultForm").on("submit", function (e) {
       // e.preventDefault();   // 페이지 새로고침 방지
 
        //const phone = $("#userPhone").val().replace(/-/g, "");
       // if (!/^01[016789]\d{7,8}$/.test(phone)) {
       //     alert("연락처를 정확히 입력해 주세요.");
       //     return;
       // }
 
        // TODO: 여기서 실제 전송
      //  alert("상담 신청이 접수되었습니다. 빠르게 연락드리겠습니다.");
      //  this.reset();
   // });
 
});//선언종료