// 首頁主視覺動畫(重複進首頁使用)
function dNone(className) {
    $(`${className}`).addClass("d-none");
}
function dShow(className) {
    $(`${className}`).removeClass("d-none");
}
$(function () {
    // loading
    setTimeout(() => {
        $(".loading_bar").addClass("animate__animated animate__fadeOut")
        $(".parallax").removeClass("lock")
        $(".wrapper").css("pointer-events", "auto")
    }, 500)

    // 文字出現
    setTimeout(() => {
        dNone(".loading_bar")
        dShow(".text.one")
    }, 1000)

    // 文字消失
    setTimeout(() => {
        $(".text.one").removeClass("animate__fadeIn")
        $(".text.one").addClass("animate__fadeOut")
    }, 2000)

    // logo向上移動
    setTimeout(() => {
        $(".logo_box").addClass("active")
        dShow(".img_tw")
        dShow(".right")
        // dShow(".lang")
        // dShow(".nav_list")
        // dShow(".nav_btn")
        dShow("footer .right")
        dShow("footer .left")
    }, 2500)

    // logo縮小
    setTimeout(() => {
        $(".logo_box .logo").addClass("scaleSmaller")

    }, 3200)

    // 光圈出現
    setTimeout(() => {
        dNone(".text.one")
        dShow(".light")
    }, 3700)

    // 各國名稱
    setTimeout(() => {
        dShow(".th")
        dShow(".jp")
        dShow(".my")
        dShow(".sg")
        dShow(".vn")
        dShow(".id")
    }, 4300)

    // 所有消失只留下logo
    setTimeout(() => {
        $(".disappear").addClass("animate__animated animate__fadeOut")
        $(".light").addClass("animate__animated animate__fadeOut")
        $(".logo_box .logo").removeClass("animate__animated animate__fadeInDown scaleSmaller")
        $(".logo_box .logo").addClass("scaleBigger")
        dShow(".img_tw_2")
    }, 11300)

    setTimeout(() => {
        dShow(".text.two")
        dShow(".text.three")
    }, 12300)


})