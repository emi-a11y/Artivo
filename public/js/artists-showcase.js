// Artists showcase: arrows, click on a side artist, keyboard and swipe, with a sliding track.
(function () {
    var band = document.getElementById('artistsBand');
    var track = document.getElementById('artistTrack');
    var viewport = document.getElementById('artistViewport');
    if (!band || !track || !viewport) return;

    var slides = Array.prototype.slice.call(track.querySelectorAll('.artist-slide'));
    var count = document.getElementById('artistCount');
    var current = 0, sw = 300, gap = 22, portfolioOpen = false;

    function measure() {
        var vp = viewport.clientWidth, sh;
        if (vp < 576)      { sw = 230; sh = 340; gap = 12; }
        else if (vp < 992) { sw = 270; sh = 400; gap = 16; }
        else               { sw = 300; sh = 440; gap = 22; }
        band.style.setProperty('--sw', sw + 'px');
        band.style.setProperty('--sh', sh + 'px');
        band.style.setProperty('--gap', gap + 'px');
    }

    function place() {
        var x = viewport.clientWidth / 2 - (current * (sw + gap) + sw / 2);
        track.style.transform = 'translateX(' + x + 'px)';
    }

    function show(i) {
        if (portfolioOpen) return;
        current = (i + slides.length) % slides.length;
        slides.forEach(function (s, n) {
            s.classList.toggle('is-active', n === current);
            s.setAttribute('aria-current', n === current ? 'true' : 'false');
        });
        if (count) count.textContent = (current + 1) + ' / ' + slides.length;
        place();
    }

    function layout(instant) {
        if (instant) track.style.transition = 'none';
        measure();
        place();
        if (instant) { void track.offsetWidth; track.style.transition = ''; }
    }

    document.getElementById('artistPrev').addEventListener('click', function () { show(current - 1); });
    document.getElementById('artistNext').addEventListener('click', function () { show(current + 1); });

    // Clicking a side artist brings it to the middle (the link inside the open one keeps working).
    slides.forEach(function (s, n) {
        s.addEventListener('click', function (e) {
            if (n !== current) { e.preventDefault(); show(n); }
        });
    });

    band.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { show(current - 1); }
        else if (e.key === 'ArrowRight') { show(current + 1); }
    });

    var startX = null;
    viewport.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch') startX = e.clientX; });
    viewport.addEventListener('pointerup', function (e) {
        if (startX === null) return;
        var dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
    });
    viewport.addEventListener('pointercancel', function () { startX = null; });

    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { layout(true); }, 80); });

    layout(true);
    show(0);

    slides.forEach(function (slide) {
        var photo = slide.querySelector('.artist-photo img');
        if (photo && photo.src) {
            var preloadedPhoto = new Image();
            preloadedPhoto.src = photo.src;
        }
        slide.querySelectorAll('.artist-artwork-data img').forEach(function (image) {
            if (image.src) {
                var preloadedArtwork = new Image();
                preloadedArtwork.src = image.src;
            }
        });
    });

    var portfolio = document.getElementById('artistPortfolio');
    var portfolioName = document.getElementById('artistPortfolioName');
    var portfolioCount = document.getElementById('artistPortfolioCount');
    var portfolioGrid = document.getElementById('artistPortfolioGrid');
    var portfolioCardSlot = document.getElementById('artistPortfolioCardSlot');
    var portfolioClose = document.getElementById('artistPortfolioClose');
    if (!portfolio || !portfolioName || !portfolioGrid || !portfolioCardSlot) return;

    var activeSlide = null;
    var activePhoto = null;
    var photoPlaceholder = null;
    var portfolioClosing = false;
    var activeTimeline = null;
    var panelTimeline = null;
    var scrollReserve = null;
    var scrollReserveHeight = 0;
    var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    var gsapReady = window.gsap && window.Flip;
    if (gsapReady) window.gsap.registerPlugin(window.Flip);

    function updateScrollMargins() {
        var navbar = document.querySelector('.artivo-nav');
        var offset = navbar ? Math.ceil(navbar.getBoundingClientRect().height) : 0;
        var value = offset + 'px';
        band.style.setProperty('--artists-header-offset', value);
        portfolio.style.setProperty('--artists-header-offset', value);
        return offset;
    }

    function maxScrollY() {
        return Math.max(0, Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - window.innerHeight);
    }

    function targetScrollY(target, offset) {
        return target.getBoundingClientRect().top + window.pageYOffset - offset;
    }

    function scrollToTarget(target, offset, behavior) {
        window.scrollTo({
            top: Math.max(0, targetScrollY(target, offset)),
            behavior: behavior
        });
    }

    function removeScrollReserve() {
        if (scrollReserve) scrollReserve.remove();
        scrollReserve = null;
        scrollReserveHeight = 0;
    }

    function reserveScrollRoom(target, offset) {
        removeScrollReserve();
        var missingRoom = Math.ceil(targetScrollY(target, offset) - maxScrollY());
        if (missingRoom <= 0) return;

        scrollReserve = document.createElement('div');
        scrollReserve.setAttribute('aria-hidden', 'true');
        scrollReserve.style.cssText = 'flex:0 0 auto;height:' + missingRoom + 'px;visibility:hidden;pointer-events:none;';
        scrollReserveHeight = missingRoom;
        document.body.appendChild(scrollReserve);
    }

    function releaseScrollRoomIfAvailable(target) {
        if (!scrollReserve) return;
        var offset = updateScrollMargins();
        if (maxScrollY() - scrollReserveHeight >= targetScrollY(target, offset)) removeScrollReserve();
    }

    function setTriggersExpanded(slide) {
        slides.forEach(function (item) {
            var itemTrigger = item.querySelector('.artist-portfolio-trigger');
            if (itemTrigger) itemTrigger.setAttribute('aria-expanded', item === slide ? 'true' : 'false');
        });
    }

    function movePhotoToPortfolio(slide) {
        if (!activePhoto || photoPlaceholder) return;
        var toneClass = slide.className.match(/\btone-\d+\b/);
        if (toneClass) portfolioCardSlot.classList.add(toneClass[0]);
        photoPlaceholder = document.createElement('div');
        photoPlaceholder.className = 'artist-photo-placeholder';
        slide.insertBefore(photoPlaceholder, activePhoto);
        portfolioCardSlot.appendChild(activePhoto);
    }

    function restorePhotoToCarousel() {
        if (photoPlaceholder && activePhoto) photoPlaceholder.replaceWith(activePhoto);
        portfolioCardSlot.classList.remove('tone-0', 'tone-1', 'tone-2');
        photoPlaceholder = null;
        activePhoto = null;
    }

    function animatePortfolioOpen() {
        var reducedMotion = motionQuery.matches;
        var cards = portfolioGrid.querySelectorAll('.portfolio-art-card');
        if (gsapReady && !reducedMotion) {
            var flipState = window.Flip.getState(activePhoto);
            movePhotoToPortfolio(activeSlide);
            portfolioGrid.classList.add('is-animating');
            window.gsap.set(cards, { y: 8, autoAlpha: 0 });
            panelTimeline = window.gsap.timeline({
                onUpdate: function () { releaseScrollRoomIfAvailable(portfolio); },
                onComplete: function () {
                    panelTimeline = null;
                    removeScrollReserve();
                }
            });
            panelTimeline.fromTo(portfolio, { height: 0 }, {
                height: 'auto',
                duration: 0.6,
                ease: 'power3.out'
            });

            activeTimeline = window.gsap.timeline({
                onComplete: function () {
                    activeTimeline = null;
                    portfolioGrid.classList.remove('is-animating');
                }
            });
            var photoEntrance = window.Flip.from(flipState, {
                duration: 0.6,
                ease: 'power3.out',
                absolute: true,
                paused: true
            });
            photoEntrance.render(0);
            activeTimeline.add(photoEntrance, 0);
            photoEntrance.paused(false);
            if (cards.length) {
                activeTimeline.fromTo(cards, { y: 8, autoAlpha: 0 }, {
                    keyframes: [
                        { y: 8, autoAlpha: 0, duration: 0.6 },
                        { y: 0, autoAlpha: 1, duration: 0.24, ease: 'power3.out' }
                    ],
                    stagger: { amount: 0.24, from: 'start' },
                    clearProps: 'transform,opacity,visibility'
                }, 0.6);
            }
        } else if (gsapReady) {
            movePhotoToPortfolio(activeSlide);
            window.gsap.set(portfolio, { height: 'auto', visibility: 'visible' });
            window.gsap.set(cards, { clearProps: 'transform,opacity,visibility' });
        } else {
            movePhotoToPortfolio(activeSlide);
            portfolio.style.height = 'auto';
            portfolio.style.opacity = '1';
            portfolio.style.visibility = 'visible';
            Array.prototype.forEach.call(cards, function (card) {
                card.style.opacity = '1';
                card.style.transform = 'none';
            });
        }
    }

    function closePortfolio() {
        if (!portfolioOpen || !activeSlide || !activePhoto || portfolioClosing) return;
        portfolioClosing = true;
        var cards = portfolioGrid.querySelectorAll('.portfolio-art-card');
        var reducedMotion = motionQuery.matches;
        if (gsapReady) {
            if (activeTimeline) activeTimeline.kill();
            if (panelTimeline) panelTimeline.kill();
            activeTimeline = null;
            panelTimeline = null;
            window.gsap.killTweensOf(activePhoto);
            window.gsap.killTweensOf(portfolio);
            window.gsap.killTweensOf(cards);
        }

        function finishClose() {
            portfolio.classList.remove('is-open');
            portfolio.setAttribute('aria-hidden', 'true');
            portfolio.inert = true;
            if (gsapReady) window.gsap.set(portfolio, { visibility: 'hidden' });
            portfolioGrid.innerHTML = '';
            portfolioGrid.classList.remove('is-animating');
            activeSlide = null;
            activePhoto = null;
            photoPlaceholder = null;
            activeTimeline = null;
            panelTimeline = null;
            portfolioClosing = false;
            portfolioOpen = false;
            setTriggersExpanded(null);
        }

        var headerOffset = updateScrollMargins();
        removeScrollReserve();
        scrollToTarget(band, headerOffset, reducedMotion ? 'auto' : 'smooth');
        portfolio.inert = true;

        if (gsapReady && !reducedMotion) {
            portfolioGrid.classList.add('is-animating');
            var closingTimeline = window.gsap.timeline({
                onComplete: function () {
                    finishClose();
                }
            });
            activeTimeline = closingTimeline;
            if (cards.length) {
                closingTimeline.to(cards, {
                    y: 6,
                    autoAlpha: 0,
                    duration: 0.16,
                    ease: 'power3.out'
                }, 0);
            }
            closingTimeline.to(portfolio, {
                height: 0,
                duration: 0.6,
                ease: 'power3.out'
            }, 0.16);
            window.requestAnimationFrame(function () {
                if (!portfolioClosing || activeTimeline !== closingTimeline || activePhoto.parentElement !== portfolioCardSlot) return;
                var flipState = window.Flip.getState(activePhoto);
                restorePhotoToCarousel();
                var photoReturn = window.Flip.from(flipState, {
                    duration: 0.6,
                    ease: 'power3.out',
                    absolute: true,
                    paused: true
                });
                photoReturn.render(0);
                closingTimeline.add(photoReturn, 0.16);
                photoReturn.paused(false);
            });
        } else {
            if (gsapReady) window.gsap.set(portfolio, { height: 0, visibility: 'hidden' });
            else {
                portfolio.style.height = '0';
                portfolio.style.opacity = '0';
                portfolio.style.visibility = 'hidden';
            }
            restorePhotoToCarousel();
            finishClose();
        }
    }

    slides.forEach(function (slide) {
        var trigger = slide.querySelector('.artist-portfolio-trigger');
        if (!trigger) return;
        trigger.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            if (portfolioOpen) return;

            var name = slide.dataset.artistName || '';
            var countLabel = slide.dataset.artistCount || '0';
            var template = slide.querySelector('.artist-artwork-data');
            var photo = slide.querySelector('.artist-photo');
            if (!photo) return;

            activeSlide = slide;
            portfolioOpen = true;

            portfolioName.textContent = name;
            portfolioCount.textContent = countLabel + ' published artwork' + (countLabel === '1' ? '' : 's');
            portfolioGrid.innerHTML = '';
            if (template) {
                Array.prototype.forEach.call(template.content.querySelectorAll('.portfolio-art-card'), function (card) {
                    portfolioGrid.appendChild(card.cloneNode(true));
                });
            }

            activePhoto = photo;
            portfolio.setAttribute('aria-hidden', 'false');
            portfolio.inert = false;
            portfolio.style.removeProperty('visibility');
            portfolio.classList.add('is-open');
            setTriggersExpanded(slide);
            var headerOffset = updateScrollMargins();
            if (gsapReady && !motionQuery.matches) {
                reserveScrollRoom(portfolio, headerOffset);
                scrollToTarget(portfolio, headerOffset, 'smooth');
                window.requestAnimationFrame(function () {
                    if (portfolioOpen && !portfolioClosing) animatePortfolioOpen();
                });
            } else {
                animatePortfolioOpen();
                scrollToTarget(portfolio, headerOffset, 'auto');
            }
        });
    });

    if (portfolioClose) portfolioClose.addEventListener('click', closePortfolio);
    window.addEventListener('resize', updateScrollMargins);
})();
