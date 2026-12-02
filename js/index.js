// 首頁獨立 js
// 控制網頁高度 - 瀏覽器header + footer
function changeContainerHeight() {
    // First we get the viewport height and we multiple it by 1% to get a value for a vh unit
    let vh = window.innerHeight * 0.01;
    // Then we set the value in the --vh custom property to the root of the document
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

$(function () {
    changeContainerHeight()
})
$(window).resize(changeContainerHeight)
$(window).resize(changeContainerHeight)
// slick 初始化
$(function () {
    $(".ad .content").slick({
        infinite: true,
        speed: 300,
        arrows: false,
        slidesToShow: 1,    //20220329 slidesToShow從3調成1, 避免後台資料過少導致slick無法作用
        centerMode: false,
        variableWidth: true
    });
})

// 物件進入viewport觸發動畫
$(function () {
    // 新增 + 移除 animate.css
    const animateCSS = (element, animation, prefix = "animate__") => {
        // We create a Promise and return it
        new Promise((resolve, reject) => {
            const animationName = `${prefix}${animation}`;
            //const node = document.querySelector(element);
            //node.classList.add(`${prefix}animated`, animationName);
            element.classList.add(`${prefix}animated`, animationName);

            // When the animation ends, we clean the classes and resolve the Promise
            function handleAnimationEnd(event) {
                event.stopPropagation();
                // node.classList.remove(`${prefix}animated`, animationName);
                // resolve('Animation ended');
                element.classList.remove(`${prefix}animated`, animationName);
                resolve("Animation ended");
            }

            // node.addEventListener('animationend', handleAnimationEnd, {once: true});
            element.addEventListener("animationend", handleAnimationEnd, {
                once: true
            });
        });
    }

    // intersectionObserver
    const options = {
        // root: $("#container2"),
        rootMargin: "50px",
        threshold: 0
    };

    const callback = (entries, observer) => {
        entries.forEach((entry) => {
            var { target } = entry;
            var className = $(target).attr('class');
            let windowWidth = $("#container2").width();
            // 20220121 修改 條件為主視覺滾出 viewport 時觸發 layout 切換

            if (
                !entry.isIntersecting &&
                $(target).attr("data-animate") == "banner"
            ) {
                $(".logo img").addClass("d-block")
                $(".info").addClass("active")
                if (windowWidth > 767) {
                    // 20240422 修改為在header footer上加gray來控制字體顏色
                    $("header").addClass("gray")
                    $("footer").addClass("gray")
                } else if (windowWidth <= 767) {

                    $(".info_trigger").addClass("active")
                    $(".info_trigger").css("position", "fixed")
                }
            } else if (
                entry.isIntersecting &&
                $(target).attr("data-animate") == "banner"
            ) {
                $(".info").removeClass("active")
                $("header").removeClass("gray")
                $("footer").removeClass("gray")
            }
            // 凱斯案例圖片進場效果 + 改變區塊寬度
            else if (
                entry.isIntersecting &&
                $(target).attr("data-animate") == "imgRow"
            ) {
                let caseCard = $(".case .card")
                $(target).children(".temp").addClass("d-none")
                caseCard.addClass("d-block")
                caseCard.css("min-width", "auto");

                // 計算圖片區塊長度，上下圖片列表取最長那排為值
                let caseContentBoxWidth = $(".case .content_box").width()
                let imgRowWidth = $(target).width()
                let nextImgRowWidth = $(target).next().width()
                let longestImgRowLength
                longestImgRowLength = imgRowWidth >= nextImgRowWidth ? imgRowWidth : nextImgRowWidth;

                if (windowWidth >= 1400) {
                    $(".case .img_list").width(longestImgRowLength + 120 + "px")
                    $(".case").width(caseContentBoxWidth + longestImgRowLength + 360 + 'px')
                } else if (windowWidth < 1400 && windowWidth >= 768) {
                    $(".case .img_list").width(longestImgRowLength + 72 + "px")
                    $(".case").width(caseContentBoxWidth + longestImgRowLength + 360 + 'px')
                } else {
                    $(".case .img_list").width("100%")
                    $(".case").width("100%")
                }
            }
            // 碰到底線 scroll箭頭消失
            else if (
                entry.isIntersecting &&
                className == "end" &&
                windowWidth > 767
            ) {
                let target = $("footer.d-md-flex.d-none .right")[0]
                $(target).addClass("animate__animated animate__fadeOutRight")
            }
            // 離開底線 scroll箭頭出現
            else if (
                !entry.isIntersecting &&
                className == "end" &&
                windowWidth > 767
            ) {
                let target = $("footer.d-md-flex.d-none .right")[0]
                $(target).removeClass("animate__animated animate__fadeOutRight")
                $(target).addClass("animate__animated animate__fadeInRight")
            }
            // 控制所有區塊的text_box和btn 
            else if (
                entry.isIntersecting &&
                $(target).attr("data-animate") == "contentBox"
            ) {
                let targetText = $(target).children(".text_box")[0]
                let targetBtnOne = $(target).children(".btn_box").children("a")[0]
                let targetBtnTwo = $(target).children(".btn_box").children("a")[1]

                // footer right 進入新的section將箭頭的href設為下一個section
                // $("footer .right").attr("href", `#${targetHref}`)
                $("footer .right").css({ "top": "0", "transition": "top 1.5s ease" })
                if (targetText) {
                    animateCSS(targetText, "fadeInUp");
                }
                if (targetBtnOne) {
                    animateCSS(targetBtnOne, "fadeInLeft");
                }
                if (targetBtnTwo) {
                    animateCSS(targetBtnTwo, "fadeInRight");
                }
            }
        });
    };

    const observer = new IntersectionObserver(callback, options);

    // 監聽元素(陣列)
    // .server
    const sections = $("section");
    for (const section of sections) {
        observer.observe(section);
    }
    // .case圖片區塊
    const imgLists = $(".img_list .img_row")
    for (const imgList of imgLists) {
        observer.observe(imgList);
    }
    // 監聽使用者滾到底部
    const ends = $(".end")
    for (const end of ends) {
        observer.observe(end);
    }
    // 所有[data-animate=contentBox]
    const contentBoxes = $("[data-animate=contentBox]")
    for (const contentBox of contentBoxes) {
        observer.observe(contentBox);
    }
    // 20220121 新增監聽banner區塊
    const banners = $("[data-animate=banner]")
    for (const banner of banners) {
        observer.observe(banner);
    }
})

// 監聽 viewport 中央元素，改變首頁箭頭 href
$(function () {
    // intersectionObserver
    // 將監視區塊設為正中央20%
    const options = {
        rootMargin: "-40% -40%",
        threshold: 0
    };

    const callback = (entries, observer) => {
        entries.forEach((entry) => {
            var { target } = entry;
            if (
                entry.isIntersecting && $(target).attr("class") == "top parallax__layer parallax__layer--base"
            ) {
                let nextSection = $(target).next().next()
                let targetHref = nextSection.attr("class").split(' ')[0]
                // footer right 進入新的section將箭頭的href設為下一個section
                $("footer .right").attr("href", `#${targetHref}`)

            } else if (
                entry.isIntersecting && $(target).attr("data-animate") == "contentBox"
            ) {
                let nextSection = $(target).parent().parent().next()
                let targetHref = nextSection.attr("class").split(' ')[0]
                // footer right 進入新的section將箭頭的href設為下一個section
                $("footer .right").attr("href", `#${targetHref}`)
            }
        });
    };

    const observer = new IntersectionObserver(callback, options);

    // 所有[data-animate=contentBox]
    const contentBoxes = $("[data-animate=contentBox]")
    for (const contentBox of contentBoxes) {
        observer.observe(contentBox);
    }
    const banners = $(".top.parallax__layer.parallax__layer--base")
    for (const banner of banners) {
        observer.observe(banner);
    }

})

// 箭頭滾動效果  20220124 移至此
$(function () {
    $('a[href*="#"]:not([href="#"])').click(function () {
        let containerWidth = $("#container2").width();
        let target = $(this.hash);
        target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
        // 螢幕大於767
        if (
            location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') &&
            location.hostname == this.hostname &&
            this.hash.slice(1) != 'top'
        ) {
            if (containerWidth > 1440) {
                $('.parallax').animate(
                    {
                        scrollTop: target.offset().left + $('.parallax').scrollTop() - 249,
                    },
                    800
                );
                return false;
            } else if (containerWidth > 1280) {
                $('.parallax').animate(
                    {
                        scrollTop: target.offset().left + $('.parallax').scrollTop() - 129,
                    },
                    800
                );
                return false;
            } else if (containerWidth > 1024) {
                $('.parallax').animate(
                    {
                        scrollTop: target.offset().left + $('.parallax').scrollTop() - 99,
                    },
                    800
                );
                return false;
            } else if (containerWidth > 768) {
                $('.parallax').animate(
                    {
                        scrollTop: target.offset().left + $('.parallax').scrollTop() + 50,
                    },
                    800
                );
                return false;
                // 螢幕小於767
            } else {
                $('.parallax').animate(
                    {
                        scrollTop: target.offset().top + $('.parallax').scrollTop() - 60,
                    },
                    800
                );
                return false;
            }
        }
    });
});

// 凱斯案例切換按鈕
$(function () {
    $(".tab_list li").on("click", function () {
        $(".tab_list li.active").removeClass("active")
        $(".img_list.active").removeClass("active")
        let targetClassName = $(this).attr("class")
        $(this).addClass("active")
        $(`.img_list.${targetClassName}`).addClass("active")
    })
})

// 解決方法 問題開合 
$(function () {
    $(".type_list li").on("click", function () {
        $(".type_list li.active").removeClass("active")
        $(this).addClass("active")
    })
})

// 廣告/最新消息開合
$(function () {
    $(".info button").on("click", function () {
        $(this).parent().toggleClass("active")
    })
    $(".info_trigger .ad_btn").on("click", function () {
        $(".ad").toggleClass("active")
    })
    $(".info_trigger .news_btn").on("click", function () {
        $(".news").toggleClass("active")
    })
})
// 20220309新增 廣告合作 滑鼠滾輪滾動
$(function () {
    $(".slick-slider").bind('mousewheel', (e) => {
        e.preventDefault();
        if (e.originalEvent.deltaY > 0) {
            $('.slick-slider').slick('slickNext');
        } else if (e.originalEvent.deltaY < 0) {
            $('.slick-slider').slick('slickPrev');
        }
    })
})

// 20220318 手機版 廣告/最新消息 按鈕
$(function () {
    // let totalHeight = $("main").innerHeight()    //202203324 原本網頁高度判定，在檔案讀取完之後，移至事件裡
    let winHeight = $(window).innerHeight()         //螢幕高度
    let footerHeight = $("footer").innerHeight()    //footer高度     
    $(".parallax").on("scroll",
        throttle(() => {
            let totalHeight = $("main").innerHeight()    //20220324 網頁高度(放scroll事件裡，避免網頁動態新增導致高度判定錯誤) 
            let scrollBottom = $(".parallax").scrollTop() + winHeight - footerHeight
            if (scrollBottom > totalHeight - 60) {
                $(".info_trigger.position-fixed").addClass("d-none")
            } else if (scrollBottom < totalHeight + 60) {
                $(".info_trigger.position-fixed").removeClass("d-none")
            }
        }, 150)
    );
})

// 依照historystate來判斷要載入哪支js
// 假如沒有則添加historystate
$(function () {
    let animate = history.state

    var includeJs = function (url) {
        var script = document.createElement("script");
        script.src = url;
        document.getElementsByTagName("body")[0].appendChild(script)
    };

    if (animate == null) {
        includeJs("js/animate.js");
        // console.log("js/animate.js")
    } else if (animate !== null && animate.animate == "animated") {
        includeJs("js/animated.js");
        // console.log("js/animated.js")
    }

    history.pushState({ animate: "animated" }, "")

})