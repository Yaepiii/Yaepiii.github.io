(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('#site-nav a[href*="#"]'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('.page__content section[id]'));
  var ticking = false;

  function setActiveLink() {
    var currentId = sections.length ? sections[0].id : null;
    var threshold = Math.min(window.innerHeight * 0.3, 220);

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= threshold) {
        currentId = section.id;
      }
    });

    links.forEach(function (link) {
      var isActive = link.hash === '#' + currentId && !link.closest('.masthead__menu-home-item');
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      window.requestAnimationFrame(setActiveLink);
      ticking = true;
    }
  }

  links.forEach(function (link) {
    link.addEventListener('click', function () {
      var hiddenLinks = document.querySelector('#site-nav .hidden-links');
      var button = document.querySelector('#site-nav button');
      if (hiddenLinks) hiddenLinks.classList.add('hidden');
      if (button) button.classList.remove('close');
      if (link.hash && document.querySelector(link.hash)) {
        window.history.pushState(null, '', link.hash);
      }
    });
  });

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  setActiveLink();
})();

(function () {
  var comparisons = Array.prototype.slice.call(document.querySelectorAll('[data-video-compare]'));
  var motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

  comparisons.forEach(function (comparison) {
    var stage = comparison.querySelector('.video-compare__stage');
    var before = comparison.querySelector('[data-compare-before]');
    var after = comparison.querySelector('[data-compare-after]');
    var range = comparison.querySelector('[data-compare-range]');
    var toggle = comparison.querySelector('[data-compare-toggle]');
    var toggleIcon = toggle.querySelector('i');
    var toggleText = toggle.querySelector('span');
    var userPaused = motionPreference.matches;
    var inView = !('IntersectionObserver' in window);
    var pointerActive = false;
    var syncFrame = null;

    function setPosition(value) {
      var position = Math.max(0, Math.min(100, Number(value)));
      var rounded = Math.round(position);
      comparison.style.setProperty('--compare-position', position + '%');
      range.value = position;
      range.setAttribute(
        'aria-valuetext',
        rounded + '% original video, ' + (100 - rounded) + '% edited video'
      );
    }

    function setPositionFromPointer(event) {
      var bounds = stage.getBoundingClientRect();
      if (bounds.width) {
        setPosition((event.clientX - bounds.left) / bounds.width * 100);
      }
    }

    function updateToggle() {
      comparison.classList.toggle('is-paused', userPaused);
      toggle.setAttribute('aria-pressed', String(userPaused));
      toggle.setAttribute('aria-label', userPaused ? 'Play comparison videos' : 'Pause comparison videos');
      toggleIcon.className = userPaused ? 'fas fa-play' : 'fas fa-pause';
      toggleText.textContent = userPaused ? 'Play' : 'Pause';
    }

    function shouldPlay() {
      return !userPaused && inView && !document.hidden;
    }

    function synchronizeVideos() {
      syncFrame = null;
      if (!shouldPlay()) return;

      if (before.readyState >= 1 && after.readyState >= 1 && !before.seeking && !after.seeking) {
        var drift = before.currentTime - after.currentTime;
        var driftMagnitude = Math.abs(drift);
        if (driftMagnitude > 0.3) {
          before.currentTime = after.currentTime;
          before.playbackRate = 1;
        } else if (driftMagnitude > 0.035) {
          before.playbackRate = drift > 0 ? 0.8 : 1.2;
        } else if (driftMagnitude < 0.015) {
          before.playbackRate = 1;
        }
      }
      syncFrame = window.requestAnimationFrame(synchronizeVideos);
    }

    function requestSynchronization() {
      if (syncFrame === null && shouldPlay()) {
        syncFrame = window.requestAnimationFrame(synchronizeVideos);
      }
    }

    function pauseVideos() {
      before.pause();
      after.pause();
      if (syncFrame !== null) {
        window.cancelAnimationFrame(syncFrame);
        syncFrame = null;
      }
    }

    function playVideos() {
      if (!shouldPlay()) {
        pauseVideos();
        return;
      }

      if (before.readyState >= 1 && after.readyState >= 1 && !before.seeking && !after.seeking) {
        before.currentTime = after.currentTime;
      }
      before.playbackRate = 1;

      [before, after].forEach(function (video) {
        var playback = video.play();
        if (playback && playback.catch) {
          playback.catch(function () {
            userPaused = true;
            pauseVideos();
            updateToggle();
          });
        }
      });
      requestSynchronization();
    }

    range.addEventListener('input', function () {
      setPosition(range.value);
    });

    stage.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'mouse' || pointerActive) {
        setPositionFromPointer(event);
      }
    }, { passive: true });

    stage.addEventListener('pointerdown', function (event) {
      pointerActive = event.pointerType !== 'mouse';
      setPositionFromPointer(event);
    }, { passive: true });

    window.addEventListener('pointerup', function () {
      pointerActive = false;
    }, { passive: true });

    window.addEventListener('pointercancel', function () {
      pointerActive = false;
    }, { passive: true });

    toggle.addEventListener('click', function () {
      userPaused = !userPaused;
      updateToggle();
      if (userPaused) {
        pauseVideos();
      } else {
        playVideos();
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        pauseVideos();
      } else {
        playVideos();
      }
    });

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) {
          playVideos();
        } else {
          pauseVideos();
        }
      }, { rootMargin: '80px 0px', threshold: 0.05 });
      observer.observe(comparison);
    }

    if (motionPreference.addEventListener) {
      motionPreference.addEventListener('change', function (event) {
        if (event.matches) {
          userPaused = true;
          updateToggle();
          pauseVideos();
        }
      });
    }

    before.addEventListener('seeked', requestSynchronization);
    after.addEventListener('seeked', requestSynchronization);
    setPosition(range.value);
    updateToggle();
    if (userPaused) pauseVideos();
  });
})();
