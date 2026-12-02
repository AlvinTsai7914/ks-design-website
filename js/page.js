// 內頁獨立 js
// 凱斯案例 - 標籤篩選


// 知識庫 - 頁籤功能
// 202220127 刪除切換，直接跳轉頁面
// $(function() {
//     $(".knowledge_base .tab_list a").on("click", function() {
//         let targetClassname = $(this).attr("class")
//         let activeListItem =  $(".knowledge_base .tab_list a.active")
//         let activeImgBox = $(".knowledge_base .img_box.d-block")
//         if  ($(this) !== activeListItem) {
//             activeListItem.removeClass("active")
//             activeImgBox.removeClass("d-block")
//             $(this).addClass("active")
//             $(`.knowledge_base .img_box.${targetClassname}`).addClass("d-block")
//         }
        
//     })
// })

// 聯絡我們 - 圖片收合展開
$(function() {
    $(".contact_us .tap_btn").on("click", function() {
        let className = $(this).attr("class").slice(8)
        $(".contact_us .tap_btn.active").removeClass("active")
        $(this).addClass("active")
        $(`.contact_us .img_box.active`).removeClass("active") 
        $(`.contact_us .img_box.${className}`).addClass("active") 
    })
})

// 服務項目 - 錨點功能
$(function () {
    $('a[href*="#"]:not([href="#"])').click(function () {
        if (
            location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') &&
            location.hostname == this.hostname &&
            this.hash.slice(1) != 'top'
        ) {
            
            var target = $(this.hash);
            target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
            if (target.length) {
                $('html, body').animate(
                    {
                        scrollTop: target.offset().top - ($(window).width() > 1400 ? 100 : 70) ,
                    },
                    500
                );
                return false;
            }
        }
    });
});