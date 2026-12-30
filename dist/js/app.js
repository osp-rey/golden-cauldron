(() => {
    "use strict";
    function anchorsNav() {
        const anchorsWrap = document.querySelectorAll(".anchors-wrap");
        if (anchorsWrap.length) {
            const headerHeight = document.querySelector(".header").clientHeight;
            const options = {
                root: null,
                rootMargin: `-${headerHeight}px 0px 0px 0px`,
                scrollMargin: "0px",
                threshold: .01
            };
            function updateOffset() {
                const headerHeight = document.querySelector(".header").clientHeight;
                anchorsWrap.forEach(wrap => {
                    wrap.style.top = `${headerHeight}px`;
                });
            }
            updateOffset();
            window.visualViewport.addEventListener("resize", updateOffset);
            window.visualViewport.addEventListener("scroll", updateOffset);
            anchorsWrap.forEach(wrap => {
                const nav = wrap.querySelector(".anchors-nav");
                const buttons = Array.from(wrap.querySelectorAll("[data-anchor]"));
                const blocks = [];
                const swiper = new Swiper(nav, {
                    speed: 900,
                    spaceBetween: 10,
                    slidesPerView: "auto",
                    breakpoints: {
                        1026: {
                            spaceBetween: 20,
                            slidesPerView: "auto"
                        }
                    }
                });
                buttons.forEach(btn => {
                    const id = btn.dataset.anchor;
                    const block = document.querySelector(`[data-anchor-block="${id}"]`);
                    if (block) {
                        blocks.push(block);
                    }
                    btn.addEventListener("click", () => {
                        const headerHeight = document.querySelector(".header").clientHeight;
                        const top = block.getBoundingClientRect().top + window.scrollY - headerHeight + 5;
                        window.scrollTo({
                            top,
                            behavior: "smooth"
                        });
                    });
                });
                if (blocks.length) {
                    blocks.forEach(block => {
                        function callback(entries, observer) {
                            entries.forEach(entry => {
                                const target = entry.target;
                                if (entry.isIntersecting) {
                                    const id = target.dataset.anchorBlock;
                                    const btn = buttons.find(b => b.dataset.anchor === id);
                                    const btnIndex = buttons.findIndex(b => b.dataset.anchor === id);
                                    buttons.forEach(b => b.classList.remove("_active"));
                                    btn.classList.add("_active");
                                    swiper.slideTo(btnIndex);
                                }
                            });
                        }
                        const observer = new IntersectionObserver(callback, options);
                        observer.observe(block);
                    });
                }
            });
        }
    }
    function burger() {
        const burger = document.querySelector("#burger");
        if (burger) {
            const burgerOverlay = document.querySelector("#burger-overlay");
            const burgerToggles = document.querySelectorAll("[data-burger-toggle]");
            const burgerAnchors = burger.querySelectorAll("a[href^='/#']");
            const burgerTabButtons = burger.querySelectorAll("[data-burger-tab-btn]");
            burgerAnchors.forEach(anchor => {
                anchor.addEventListener("click", () => {
                    handleClose();
                });
            });
            document.body.addEventListener("click", handleClose);
            burger.addEventListener("click", e => e.stopPropagation());
            burgerToggles.forEach(btn => {
                btn.addEventListener("click", e => {
                    e.stopPropagation();
                    if (burger.classList.contains("_open")) {
                        handleClose();
                    } else {
                        handleOpen();
                    }
                });
            });
            function updateHeightBurger() {
                const headerHeight = document.querySelector(".header").clientHeight;
                burger.style.top = `${headerHeight}px`;
                burger.style.maxHeight = `${window.visualViewport.height - headerHeight}px`;
            }
            function handleOpen() {
                document.body.classList.add("body-hidden");
                burger.classList.add("_open");
                updateHeightBurger();
            }
            function handleClose() {
                document.body.classList.remove("body-hidden");
                burger.classList.remove("_open");
            }
            window.visualViewport.addEventListener("resize", updateHeightBurger);
            window.visualViewport.addEventListener("scroll", updateHeightBurger);
            updateHeightBurger();
            if (burgerTabButtons.length) {
                const tabs = burger.querySelectorAll("[data-burger-tab]");
                burgerTabButtons.forEach(btn => {
                    btn.addEventListener("click", () => {
                        const id = btn.dataset.burgerTabBtn;
                        const tab = burger.querySelector(`[data-burger-tab="${id}"]`);
                        if (!tab) return;
                        tabs.forEach(t => {
                            t.classList.remove("_show");
                            setTimeout(() => {
                                t.classList.remove("_active");
                            }, 150);
                        });
                        setTimeout(() => {
                            tab.classList.add("_active");
                            setTimeout(() => {
                                tab.classList.add("_show");
                            }, 150);
                        }, 150);
                    });
                });
            }
        }
    }
    function buttonsNote() {
        const buttons = document.querySelectorAll("[data-btn-note]");
        if (buttons.length) {
            buttons.forEach(btn => {
                btn.addEventListener("click", () => {
                    const selectorTarget = btn.dataset.targetNote;
                    const target = document.querySelector(selectorTarget);
                    const value = btn.dataset.btnNote;
                    if (target) {
                        target.value = value;
                    }
                });
            });
        }
    }
    function changeModalTitle() {
        const buttons = document.querySelectorAll("[data-fancybox][data-modal-title]");
        if (buttons.length) {
            buttons.forEach(btn => {
                btn.addEventListener("click", () => {
                    const titleValue = btn.dataset.modalTitle;
                    if (titleValue) {
                        const selector = btn.getAttribute("href") || btn.dataset.src;
                        const modalTitle = document.querySelector(selector).querySelector(".modal__title");
                        if (modalTitle) modalTitle.textContent = titleValue;
                    }
                });
            });
        }
    }
    function copy() {
        const buttons = document.querySelectorAll("[data-copy]");
        if (buttons.length) {
            buttons.forEach(btn => {
                btn.addEventListener("click", () => {
                    const value = btn.dataset.copy;
                    const tooltip = tippy(btn, {
                        content: "Скопировано",
                        trigger: "manual"
                    });
                    tooltip.show();
                    setTimeout(() => {
                        tooltip.hide();
                    }, 1e3);
                    navigator.clipboard.writeText(value).then(() => {
                        tooltip.show();
                        setTimeout(() => {
                            tooltip.hide();
                        }, 1e3);
                    });
                });
            });
        }
    }
    function dropOver() {
        const buttons = document.querySelectorAll("[data-drop-over-btn]");
        if (buttons.length) {
            const overlay = document.querySelector(".drop-over-overlay");
            const drops = document.querySelectorAll("[data-drop-over]");
            drops.forEach(drop => {
                drop.addEventListener("mouseleave", e => {
                    const id = drop.dataset.dropOver;
                    const btn = document.querySelector(`[data-drop-over-btn="${id}"]`);
                    if (!btn || btn.contains(e.relatedTarget)) return;
                    drop.classList.remove("_open");
                    btn.classList.remove("_active");
                    overlay.classList.remove("_active");
                });
            });
            buttons.forEach(btn => {
                let timeout;
                const id = btn.dataset.dropOverBtn;
                btn.addEventListener("mouseover", () => {
                    clearTimeout(timeout);
                    const headerHeight = document.querySelector(".header").clientHeight;
                    timeout = setTimeout(() => {
                        const drop = document.querySelector(`[data-drop-over="${id}"]`);
                        buttons.forEach(b => b.classList.remove("_active"));
                        if (!drop) return;
                        drops.forEach(d => d.classList.remove("_open"));
                        drop.classList.add("_open");
                        drop.style.top = `${headerHeight}px`;
                        drop.style.maxHeight = `calc(100svh - ${headerHeight}px)`;
                        btn.classList.add("_active");
                        overlay.classList.add("_active");
                    }, 150);
                });
                btn.addEventListener("mouseout", e => {
                    timeout = setTimeout(() => {
                        const drop = document.querySelector(`[data-drop-over="${id}"]`);
                        if (!drop || drop.contains(e.relatedTarget)) return;
                        drop.classList.remove("_open");
                        btn.classList.remove("_active");
                        overlay.classList.remove("_active");
                    }, 150);
                });
            });
        }
    }
    function handleSubmitCf7() {
        const forms = document.querySelectorAll(".wpcf7");
        if (forms.length) {
            forms.forEach(el => {
                el.addEventListener("wpcf7mailsent", () => {
                    Fancybox.close();
                    Fancybox.show([ {
                        type: "inline",
                        src: "#modal-thank"
                    } ]);
                });
            });
        }
    }
    function historyToggle() {
        const items = document.querySelectorAll(".s-history__slide");
        if (items.length) {
            items.forEach(item => {
                item.addEventListener("click", () => {
                    items.forEach(i => {
                        i.classList.remove("_show");
                        setTimeout(() => {
                            i.classList.remove("_active");
                            i.classList.remove("_open");
                        }, 300);
                    });
                    setTimeout(() => {
                        item.classList.add("_active");
                        setTimeout(() => {
                            item.classList.add("_open");
                            setTimeout(() => {
                                item.classList.add("_show");
                            }, 100);
                        }, 300);
                    }, 300);
                });
            });
        }
    }
    function inputFiles() {
        const items = document.querySelectorAll(".input-file");
        if (items.length) {
            items.forEach(item => {
                const input = document.querySelector("input[type='file']");
                input.addEventListener("change", e => {
                    const text = item.querySelector(".file-text");
                    const file = e.target.files[0];
                    if (file) {
                        text.textContent = file.name;
                    }
                });
            });
        }
    }
    function inputmask() {
        const inputs = document.querySelectorAll('input[type="tel"]');
        const im = new Inputmask("+7 (999) 999-99-99");
        im.mask(inputs);
    }
    function createScript(url, type) {
        if (!url) return;
        return new Promise((resolve, reject) => {
            const script = document.querySelector(`script[src="${url}"]`);
            if (script) {
                resolve(script);
            } else {
                const htmlScript = document.createElement("script");
                htmlScript.src = url;
                if (type) {
                    htmlScript.type = type;
                }
                htmlScript.onload = () => {
                    resolve(htmlScript);
                };
                htmlScript.onerror = () => {
                    reject(new Error(`Не удалось загрузить скрипт: ${url}`));
                };
                document.head.appendChild(htmlScript);
            }
        });
    }
    function slideUp(target, duration = 500, showmore = 0) {
        if (!target.classList.contains("_slide")) {
            target.classList.add("_slide");
            target.style.transitionProperty = "height, margin, padding";
            target.style.transitionDuration = duration + "ms";
            target.style.height = `${target.offsetHeight}px`;
            target.offsetHeight;
            target.style.overflow = "hidden";
            target.style.height = showmore ? `${showmore}px` : `0px`;
            target.style.paddingTop = 0;
            target.style.paddingBottom = 0;
            target.style.marginTop = 0;
            target.style.marginBottom = 0;
            window.setTimeout(() => {
                target.hidden = !showmore ? true : false;
                !showmore ? target.style.removeProperty("height") : null;
                target.style.removeProperty("padding-top");
                target.style.removeProperty("padding-bottom");
                target.style.removeProperty("margin-top");
                target.style.removeProperty("margin-bottom");
                !showmore ? target.style.removeProperty("overflow") : null;
                target.style.removeProperty("transition-duration");
                target.style.removeProperty("transition-property");
                target.classList.remove("_slide");
                document.dispatchEvent(new CustomEvent("slideUpDone", {
                    detail: {
                        target
                    }
                }));
            }, duration);
        }
    }
    function slideDown(target, duration = 500, showmore = 0) {
        if (!target.classList.contains("_slide")) {
            target.classList.add("_slide");
            target.hidden = target.hidden ? false : null;
            showmore ? target.style.removeProperty("height") : null;
            let height = target.offsetHeight;
            target.style.overflow = "hidden";
            target.style.height = showmore ? `${showmore}px` : `0px`;
            target.style.paddingTop = 0;
            target.style.paddingBottom = 0;
            target.style.marginTop = 0;
            target.style.marginBottom = 0;
            target.offsetHeight;
            target.style.transitionProperty = "height, margin, padding";
            target.style.transitionDuration = duration + "ms";
            target.style.height = height + "px";
            target.style.removeProperty("padding-top");
            target.style.removeProperty("padding-bottom");
            target.style.removeProperty("margin-top");
            target.style.removeProperty("margin-bottom");
            window.setTimeout(() => {
                target.style.removeProperty("height");
                target.style.removeProperty("overflow");
                target.style.removeProperty("transition-duration");
                target.style.removeProperty("transition-property");
                target.classList.remove("_slide");
                document.dispatchEvent(new CustomEvent("slideDownDone", {
                    detail: {
                        target
                    }
                }));
            }, duration);
        }
    }
    function createEl(tag, classes = "") {
        const item = document.createElement(tag);
        if (classes) {
            classes.split(" ").forEach(c => {
                item.classList.add(c);
            });
        }
        return item;
    }
    function map() {
        const maps = document.querySelectorAll(".map");
        if (maps.length) {
            maps.forEach(map => {
                const options = {
                    root: null,
                    rootMargin: "0px",
                    scrollMargin: "0px",
                    threshold: .01
                };
                function callback(entries, observer) {
                    entries.forEach(entry => {
                        const target = entry.target;
                        if (entry.isIntersecting) {
                            createScript("https://api-maps.yandex.ru/2.1/?apikey=b46e9249-4925-4460-b11c-3aaf76ad0115&lang=ru_RU", "text/javascript").then(() => handlerCreateMap(target));
                            observer.unobserve(target);
                        }
                    });
                }
                const observer = new IntersectionObserver(callback, options);
                observer.observe(map);
            });
            function handlerCreateMap(map) {
                const center = JSON.parse(map.dataset.center);
                const zoom = Number(map.dataset.zoom);
                const iconHref = map.dataset.icon;
                let iconSize = [ 60, 68 ];
                let iconPosition = [ -30, -68 ];
                let objectMark = {};
                if (iconHref) {
                    objectMark = {
                        iconLayout: "default#image",
                        iconImageHref: iconHref,
                        iconImageSize: iconSize,
                        iconImageOffset: iconPosition
                    };
                }
                function init() {
                    const htmlMap = new ymaps.Map(map, {
                        center,
                        zoom
                    });
                    const placemark = new ymaps.Placemark(center, {}, objectMark);
                    htmlMap.geoObjects.add(placemark);
                    htmlMap.controls.remove("geolocationControl");
                    htmlMap.controls.remove("searchControl");
                    htmlMap.controls.remove("trafficControl");
                    htmlMap.controls.remove("typeSelector");
                    htmlMap.controls.remove("fullscreenControl");
                    htmlMap.controls.remove("rulerControl");
                }
                ymaps.ready(init);
            }
        }
    }
    function sliders() {
        const heroSlider = document.querySelector(".s-hero__slider");
        if (heroSlider) {
            const sliderToggleWrap = document.querySelector(".s-hero__slider-toggle");
            const sliderToggles = Array.from(sliderToggleWrap.querySelectorAll("li"));
            const sliderInfos = document.querySelectorAll(".s-hero__info");
            let activeSlide = 0;
            const paginationItems = Array.from(document.querySelectorAll(".s-hero .slider-pagination-item"));
            let timeout;
            const swiper = new Swiper(heroSlider, {
                speed: 900,
                on: {
                    init: swiper => {
                        const {activeIndex} = swiper;
                        activeSlide = activeIndex;
                        const paginationItem = paginationItems[activeSlide];
                        paginationItem.classList.add("_progress");
                        slidePaginationProgress(swiper);
                    },
                    slideChange: swiper => {
                        const {activeIndex} = swiper;
                        activeSlide = activeIndex;
                        const paginationItem = paginationItems[activeSlide];
                        sliderToggles.forEach(s => s.classList.remove("_active"));
                        sliderToggles[activeIndex].classList.add("_active");
                        paginationItem.classList.add("_progress");
                        paginationItems.forEach((item, index) => {
                            if (index > activeIndex) {
                                item.classList.remove("_progress");
                                item.classList.add("_off-progress-transition");
                            } else if (index < activeIndex) {
                                item.classList.add("_progress");
                                item.classList.add("_off-progress-transition");
                            } else {
                                item.classList.add("_off-progress");
                                setTimeout(() => {
                                    item.classList.remove("_off-progress");
                                }, 10);
                            }
                            setTimeout(() => {
                                item.classList.remove("_off-progress-transition");
                            }, 10);
                        });
                        slidePaginationProgress(swiper);
                    }
                }
            });
            function updateOffsetInfoSlider() {
                sliderInfos.forEach(info => {
                    info.style.paddingBottom = sliderToggleWrap.clientHeight + 25 + "px";
                });
            }
            function slidePaginationProgress(swiper) {
                if (activeSlide + 1 === swiper.slides.length) {
                    clearTimeout(timeout);
                    timeout = setTimeout(() => {
                        paginationItems.forEach(p => {
                            p.classList.remove("_progress");
                            p.classList.add("_off-progress");
                        });
                        setTimeout(() => {
                            swiper.slideTo(0);
                            paginationItems.forEach(p => {
                                p.classList.remove("_off-progress");
                            });
                        }, 10);
                    }, 5500);
                } else {
                    clearTimeout(timeout);
                    timeout = setTimeout(() => {
                        swiper.slideNext();
                    }, 5500);
                }
            }
            if (window.matchMedia("(min-width: 1026px)").matches) {
                window.visualViewport.addEventListener("resize", updateOffsetInfoSlider);
                window.visualViewport.addEventListener("scroll", updateOffsetInfoSlider);
                updateOffsetInfoSlider();
            }
            sliderToggles.forEach((toggle, index) => {
                toggle.addEventListener("click", () => {
                    clearTimeout(timeout);
                    swiper.slideTo(index);
                });
            });
        }
        const brandsSlider = document.querySelector(".s-brands__slider");
        if (brandsSlider) {
            const swiper = new Swiper(brandsSlider, {
                speed: 900,
                spaceBetween: 5,
                slidesPerView: "auto",
                scrollbar: {
                    el: ".s-brands .slider-scrollbar",
                    draggable: true
                },
                autoplay: {
                    delay: 6e3
                },
                breakpoints: {
                    1026: {
                        spaceBetween: 20,
                        slidesPerView: 3
                    },
                    768: {
                        spaceBetween: 10,
                        slidesPerView: "auto"
                    }
                }
            });
        }
        const newsSlider = document.querySelector(".s-news__slider");
        if (newsSlider) {
            const swiper = new Swiper(newsSlider, {
                speed: 900,
                slidesPerView: "auto",
                spaceBetween: 5,
                autoplay: {
                    delay: 5500
                },
                scrollbar: {
                    el: ".s-news .slider-scrollbar",
                    draggable: true
                },
                breakpoints: {
                    1026: {
                        slidesPerView: "auto",
                        spaceBetween: 20
                    },
                    768: {
                        slidesPerView: "auto",
                        spaceBetween: 10
                    }
                }
            });
        }
        const partnersSlider = document.querySelector(".s-partners__slider");
        if (partnersSlider) {
            const swiper = new Swiper(partnersSlider, {
                speed: 900,
                spaceBetween: 5,
                slidesPerView: "auto",
                autoplay: {
                    delay: 6e3
                },
                scrollbar: {
                    el: ".s-partners .slider-scrollbar",
                    draggable: true
                },
                breakpoints: {
                    1026: {
                        spaceBetween: 20,
                        slidesPerView: "auto"
                    },
                    768: {
                        spaceBetween: 10,
                        slidesPerView: "auto"
                    }
                }
            });
        }
        const historySlider = document.querySelector(".s-history__slider");
        if (historySlider && window.matchMedia("(max-width: 1199px)").matches) {
            const swiper = new Swiper(historySlider, {
                speed: 900,
                slidesPerView: "auto",
                spaceBetween: 10,
                scrollbar: {
                    el: ".s-history .slider-scrollbar",
                    draggable: true
                }
            });
        }
        const teamSlider = document.querySelector(".s-team__slider");
        if (teamSlider) {
            const swiper = new Swiper(teamSlider, {
                speed: 900,
                spaceBetween: 15,
                slidesPerView: "auto",
                scrollbar: {
                    el: ".s-team .slider-scrollbar",
                    draggable: true
                },
                autoplay: {
                    delay: 5500
                },
                breakpoints: {
                    1200: {
                        spaceBetween: 20,
                        slidesPerView: 4
                    },
                    1026: {
                        spaceBetween: 20,
                        slidesPerView: 3
                    }
                }
            });
        }
        const certificatesSlider = document.querySelector(".s-certificates__slider");
        if (certificatesSlider) {
            const swiper = new Swiper(certificatesSlider, {
                speed: 900,
                spaceBetween: 15,
                slidesPerView: "auto",
                scrollbar: {
                    el: ".s-certificates .slider-scrollbar",
                    draggable: true
                },
                autoplay: {
                    delay: 5500
                },
                breakpoints: {
                    1200: {
                        spaceBetween: 20,
                        slidesPerView: 4
                    },
                    1026: {
                        spaceBetween: 20,
                        slidesPerView: 3
                    }
                }
            });
        }
        const offerSlider = document.querySelector(".s-offer__slider");
        if (offerSlider) {
            const swiper = new Swiper(offerSlider, {
                speed: 900,
                slidesPerView: "auto",
                spaceBetween: 15,
                autoplay: {
                    delay: 5500
                },
                scrollbar: {
                    el: ".s-offer .slider-scrollbar",
                    draggable: true
                },
                breakpoints: {
                    1026: {
                        slidesPerView: 3,
                        spaceBetween: 20
                    }
                }
            });
        }
        const productionSlider = document.querySelector(".s-production__slider");
        if (productionSlider) {
            const swiper = new Swiper(productionSlider, {
                speed: 900,
                slidesPerView: "auto",
                spaceBetween: 15,
                autoplay: {
                    delay: 5500
                },
                scrollbar: {
                    el: ".s-production .slider-scrollbar",
                    draggable: true
                },
                breakpoints: {
                    1026: {
                        slidesPerView: "auto",
                        spaceBetween: 20
                    }
                }
            });
        }
    }
    function spoller() {
        const spollers = document.querySelectorAll(".spoller");
        if (spollers.length) {
            spollers.forEach(spoller => {
                let isSlide = false;
                const btn = spoller.querySelector(".spoller-btn");
                const body = spoller.querySelector(".spoller-body");
                slideUp(body, 0);
                btn.addEventListener("click", () => {
                    if (isSlide) return;
                    isSlide = true;
                    if (spoller.classList.contains("_active")) {
                        slideUp(body, 300);
                        spoller.classList.remove("_active");
                    } else {
                        slideDown(body, 300);
                        spoller.classList.add("_active");
                    }
                    setTimeout(() => {
                        isSlide = false;
                    }, 300);
                });
            });
        }
    }
    function tab() {
        const buttons = document.querySelectorAll("[data-tab-btn]");
        if (buttons.length) {
            buttons.forEach(btn => {
                btn.addEventListener("click", () => {
                    const container = btn.closest(".tabs");
                    const tabId = btn.dataset.tabBtn;
                    const allButtons = container.querySelector(".tabs-nav").querySelectorAll("[data-tab-btn]");
                    const allTabs = [];
                    const allTabsContents = container.querySelectorAll(":scope > .tabs-content");
                    allTabsContents.forEach(tabsContent => {
                        const tabs = Array.from(tabsContent.children).filter(child => child.hasAttribute("data-tab"));
                        allTabs.push(...tabs);
                    });
                    const currentTabs = container.querySelectorAll(`[data-tab="${tabId}"]`);
                    allTabs.forEach(t => {
                        t.classList.remove("_show");
                        setTimeout(() => {
                            t.classList.remove("_active");
                        }, 150);
                    });
                    setTimeout(() => {
                        currentTabs.forEach(t => {
                            t.classList.add("_active");
                            setTimeout(() => {
                                t.classList.add("_show");
                            }, 150);
                        });
                    }, 150);
                    allButtons.forEach(b => b.classList.remove("_active"));
                    btn.classList.add("_active");
                });
            });
        }
    }
    function videoPlayer() {
        const players = document.querySelectorAll(".video-player");
        if (players.length) {
            players.forEach(player => {
                const video = player.querySelector(".video-player-media");
                player.addEventListener("click", () => {
                    console.log("fa");
                    if (player.classList.contains("_play")) {
                        player.classList.remove("_play");
                        video.pause();
                    } else {
                        if (!video.src) video.src = video.dataset.src;
                        player.classList.add("_play");
                        video.play();
                    }
                });
                video.addEventListener("ended", () => {
                    player.classList.remove("_play");
                });
            });
        }
    }
    document.addEventListener("DOMContentLoaded", () => {
        buttonsNote();
        changeModalTitle();
        handleSubmitCf7();
        inputmask();
        spoller();
        tab();
        dropOver();
        burger();
        sliders();
        videoPlayer();
        map();
        anchorsNav();
        historyToggle();
        inputFiles();
        copy();
        Fancybox.bind("[data-fancybox]", {
            on: {
                destroy: instance => {
                    const id = instance.getSlide().src;
                    if (id.includes("#modal")) {
                        const modal = document.querySelector(id);
                        const inputNote = modal.querySelector(".input-note");
                        const modalTitle = modal.querySelector(".modal__title[data-text]");
                        if (inputNote) inputNote.value = "";
                        if (modalTitle) modalTitle.textContent = modalTitle.dataset.text;
                    }
                }
            }
        });
    });
})();