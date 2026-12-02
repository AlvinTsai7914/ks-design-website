// 首頁主視覺動畫(第一次進首頁使用)
function dNone(className) {
    $(`${className}`).addClass("d-none");
}
function dShow(className) {
    $(`${className}`).removeClass("d-none");
}
function animateStart() {
    // loading
    setTimeout(() => {
        $(".loading_bar").addClass("animate__animated animate__fadeOut")
        $(".parallax").removeClass("lock")
        $(".wrapper").css("pointer-events", "auto")
    }, 0)

    // 文字出現
    setTimeout(() => {
        dNone(".loading_bar")
        dShow(".text.one")
    }, 500)

    // 文字消失
    setTimeout(() => {
        $(".text.one").removeClass("animate__fadeIn")
        $(".text.one").addClass("animate__fadeOut")
    }, 1500)

    // logo向上移動
    setTimeout(() => {
        $(".logo_box").addClass("active")
        dShow(".img_tw")
        dShow(".right")
        // dShow(".lang")
        // dShow(".nav_btn")
        // dShow(".nav_list")
        dShow("footer .right")
        dShow("footer .left")
    }, 2000)

    // logo縮小
    setTimeout(() => {
        $(".logo").addClass("scaleSmaller")

    }, 2700)

    // 光圈出現
    setTimeout(() => {
        dNone(".text.one")
        dShow(".light")
    }, 3200)

    // 各國名稱
    setTimeout(() => {
        dShow(".th")
        dShow(".jp")
        dShow(".my")
        dShow(".sg")
        dShow(".vn")
        dShow(".id")
    }, 3800)

    // 所有消失只留下logo
    setTimeout(() => {
        $(".disappear").addClass("animate__animated animate__fadeOut")
        $(".light").addClass("animate__animated animate__fadeOut")
        $(".logo_box .logo").removeClass("animate__animated animate__fadeInDown scaleSmaller")
        $(".logo_box .logo").addClass("scaleBigger")
        dShow(".img_tw_2")
    }, 10800)

    setTimeout(() => {
        dShow(".text.two")
        dShow(".text.three")
    }, 11800)
}
// 判斷 window onload 來縮短讀取時間
$(window).on("load", () => {
    // console.log('onload')
    $(".wrapper").addClass("loaded")
    setTimeout(() => {
        animateStart()
    }, 1000)
})
// 如果onload超過3秒，動畫直接執行
$(document).ready(function () {
    // console.log("ready")
    setTimeout(() => {
        $(".loaded").length === 0 && $(".wrapper").addClass("loaded") && animateStart();
    }, 3000)
})
