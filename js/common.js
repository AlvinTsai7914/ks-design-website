// 共用 js
// 節流器
function throttle(func, timeout = 250) {
    let last;
    let timer;

    return function () {
        const context = this;
        const args = arguments;
        const now = +new Date();

        if (last && now < last + timeout) {
            clearTimeout(timer)
            timer = setTimeout(function () {
                last = now
                func.apply(context, args)
            }, timeout)
        } else {
            last = now
            func.apply(context, args)
        }
    }
}

function debounce(func, delay = 250) {
    let timer = null;

    return () => {
        let context = this;
        let args = arguments;

        clearTimeout(timer);
        timer = setTimeout(() => {
            func.apply(context, args);
        }, delay)
    }
}

// 防止transition在網頁剛載入時出現效果 (圖片橫移)
$(function () {
    $(".transition_none").removeClass("transition_none")
})
// nav_list_m 側選單
$(function () {
    $("header .open").on("click", function () {
        $(".nav_list_m").addClass("active")
        $("body").addClass("lock")
    })

    $("header .close").on("click", function () {
        $(".nav_list_m").removeClass("active")
        $("body").removeClass("lock")
    })
})

// 語言列
$(function () {
    let langTimeout
    $(".lang .current").on("click", function () {
        // 清除關閉語言列 timeout
        clearTimeout(langTimeout)
        // 語言列開啟
        $(".lang").toggleClass("active")
        // 設定關閉 timeout 
        langTimeout = setTimeout(() => {
            $(".lang").removeClass("active")
        }, 3000)
    })
})

// 點擊/滾動網頁 關閉介面
$(function () {
    $(document).mouseup(function (e) {
        var info = $(".info div.active");
        var navList = $(".nav_list_m.active")
        var current = $(".lang .current")
        var change = $(".lang .change")
        if (!info.is(e.target) && info.has(e.target).length === 0) {
            info.removeClass("active")
        }
        if (!navList.is(e.target) && navList.has(e.target).length === 0) {
            navList.removeClass("active")
            // 20220128 修改 解除網頁滾動鎖定
            $("body").removeClass("lock")
        }
        if (!current.is(e.target) && current.has(e.target).length === 0) {
            change.removeClass("active")
        }
    });

    $(".parallax").scroll(
        throttle(() => {
            var info = $(".info div.active");
            info.removeClass("active")
        })
    )
})
// gototop
$(function () {
    // gototop
    var $goToTop = $(".gototop");
    var iScrollPointA = 0; //滾回的位置
    var iScrollPointB = 20; //滾到的位置 出現gototop

    //滾動事件
    var oScrollTimer = null;
    $(window).on("scroll", function () {
        if (oScrollTimer) {
            clearTimeout(oScrollTimer);
        }
        oScrollTimer = setTimeout(function () {
            if ($(window).scrollTop() > iScrollPointB) {
                $goToTop.removeClass("d-none");
            } else {
                $goToTop.addClass("d-none");
            }
        }, 150);
    });

    // 讓捲軸用動畫的方式移動到到指定id位罝
    $goToTop.on("click", function () {
        var $body = window.opera ? (document.compatMode === "CSS1Compat" ? $("html") : $("body")) : $("html,body"); //修正 Opera 問題
        $body.animate({ scrollTop: iScrollPointA }, 500);
        return false;
    });

})

// 關於我們/聯絡我們 折疊圖片
$(function () {
    $(".folder_item").on("click", function () {
        $(".folder_item.active").removeClass("active")
        $(this).addClass("active")
    })
})

// 20220121 移動 解決方案詳細頁/知識庫詳細頁 slider
$(function () {
    let related = $(".related")

    if ($(related).length) {
        $(".related").slick({
            dots: false,
            infinite: true,
            speed: 300,
            slidesToShow: 3,
            slidesToScroll: 3,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 3,
                        infinite: true,
                        dots: true
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 2
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
                }
            ]
        });
    }
})
