jQuery(function ($) {
	// Inject accessible hamburger toggle button into #pageNavigationHolder
	var $navHolder = $("#pageNavigationHolder");
	var $navLinks = $("#navigationLinks");

	if ($navHolder.length && $navLinks.length && !$navHolder.find(".nav-toggle").length) {
		var $toggle = $(
			'<button type="button" class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">' +
				'<span></span><span></span><span></span>' +
			'</button>'
		);
		$navHolder.append($toggle);

		$toggle.bind("click", function (e) {
			e.stopPropagation();
			var open = $navLinks.toggleClass("is-open").hasClass("is-open");
			$toggle.toggleClass("is-open", open).attr("aria-expanded", open ? "true" : "false");
		});

		$(document).bind("click", function (e) {
			if ($navLinks.hasClass("is-open") && !$(e.target).closest("#navigationLinks, .nav-toggle").length) {
				$navLinks.removeClass("is-open");
				$toggle.removeClass("is-open").attr("aria-expanded", "false");
			}
		});
	}

	// Products page: tap-to-toggle hotspots on touch/mobile devices
	if ($("body").hasClass("page-products")) {
		var isTouchOrMobile = function () {
			return window.innerWidth <= 1024 || ("ontouchstart" in window);
		};

		$.each([1, 2, 3], function (_, idx) {
			$("#plus_btn_" + idx).bind("click", function (e) {
				if (!isTouchOrMobile()) return;
				e.stopPropagation();
				var $target = $("#buble_" + idx);
				var wasVisible = $target.is(":visible");
				$("#buble_1, #buble_2, #buble_3").stop(true, true).fadeOut(150);
				if (!wasVisible) {
					$target.stop(true, true).fadeIn(200);
				}
			});
		});

		$(document).bind("click", function (e) {
			if (!isTouchOrMobile()) return;
			if (!$(e.target).closest("#plus_btn_1, #plus_btn_2, #plus_btn_3, #buble_1, #buble_2, #buble_3").length) {
				$("#buble_1, #buble_2, #buble_3").stop(true, true).fadeOut(150);
			}
		});

		// Fallback: ensure bullets become visible on small screens even if inview fires late
		if (window.innerWidth <= 1024) {
			$("#sec_2, #sec_3, #sec_4, #sec_5, #sec_6, #sec_7").css("opacity", 1);
		}
	}

	// Contact page: add close button to Google Map modal
	var $mapModal = $("#mapIframe");
	if ($mapModal.length && !$mapModal.find(".map-close-btn").length) {
		var $closeBtn = $('<button type="button" class="map-close-btn" aria-label="Close map">&times;</button>');
		$mapModal.append($closeBtn);
		$closeBtn.bind("click", function () {
			$(".overlayer").fadeOut(100);
			$mapModal.fadeOut(100);
		});
	}
});
