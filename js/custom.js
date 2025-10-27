(function ($) {
    "use strict";

/* ----------------------------
    preloader
    ------------------------------ */

$(window).on('load', function(){        
	$('#preloader').delay(300).fadeOut('slow',function(){
	$(this).remove();
	});
});

/* ----------------------------
    jQuery sticky area
    ------------------------------ */
	
$('.navigation').sticky({
	topSpacing: 0,
});
	
/* ----------------------------
    counter up
    ------------------------------ */

$('.counter').counterUp({
		delay: 10,
		time: 2000
	});

/* ----------------------------
    WOW Animation
    ------------------------------ */

new WOW({
    boxClass: 'wow',
    animateClass: 'animated',
    offset: 0,
    mobile: true,
    live: true
}).init();

/* ----------------------------
    venobox
    ------------------------------ */

$('.venobox').venobox();

/* ----------------------------
    Top Scroll
    ------------------------------ */

var offset = 220;
var duration = 500;
jQuery(window).on('scroll', function() {
	if (jQuery(this).scrollTop() > offset) {
		jQuery('.scroll-top').fadeIn(duration);
	} else {
		jQuery('.scroll-top').fadeOut(duration);
	}
});
jQuery('.scroll-top').on('click', function() {
	event.preventDefault();
	jQuery('html, body').animate({scrollTop: 0}, duration);
	return false;
})

/* ----------------------------
	@module       Copyright
	@description  Evaluates the copyright year
    ------------------------------ */
	
var currentYear = (new Date).getFullYear();
	$(document).ready(function () {
		$(".current-year").text((new Date).getFullYear());
});

/* ----------------------------
    portfolio
    ------------------------------ */

var filterList = {
	init: function () {
	// MixItUp plugin
	// http://mixitup.io
	$('#portfoliolist').mixItUp({
  		selectors: {
    	target: '.portfolio',
    	filter: '.filter'	
    		},
				load: {
				filter: '.portfolio1, .portfolio2, .portfolio3, .portfolio4, .portfolio5'  
			}     
		});								
	}
};

// Run the show!
filterList.init();

/* ----------------------------
    testimonial
    ------------------------------ */
	
$('.testimonial-carousel').owlCarousel({
	loop: true,
	margin: 10,
	dots:true,
	nav: false,
	autoplay:true,
	responsiveClass: true,
	responsive: {
	  0: {
		items: 1
	  },
	  767: {
		items: 1
	  },
	  768: {
		items: 2
	  },
	  1000: {
		items: 2,
		loop: true,
		margin: 20
	  }
	}
})

/* ----------------------------
    partner
    ------------------------------ */
	
$('.partner-carousel').owlCarousel({
	loop: true,
	margin: 10,
	dots:false,
	nav: false,
	autoplay:true,
	responsiveClass: true,
	responsive: {
	  0: {
		items: 2
	  },
	  767: {
		items: 3
	  },
	  768: {
		items: 3
	  },
	  1000: {
		items: 5,
		loop: true
	  }
	}
})


/* ----------------------------
    Banner轮播动画
    ------------------------------ */

$(document).ready(function() {
    // 轮播切换时的动画效果
    $('#myCarousel').on('slide.bs.carousel', function (e) {
        // 隐藏当前活动项的文字
        $(e.target).find('.carousel-item.active .slider-text-content').css({
            'opacity': '0',
            'animation': 'none'
        });
    });
    
    $('#myCarousel').on('slid.bs.carousel', function (e) {
        // 显示新活动项的文字动画
        var $activeItem = $(e.target).find('.carousel-item.active');
        var $textContent = $activeItem.find('.slider-text-content');
        
        // 重置动画
        $textContent.css({
            'opacity': '0',
            'animation': 'none'
        });
        
        // 延迟执行动画
        setTimeout(function() {
            $textContent.css({
                'animation': 'fadeInUp 1s ease-out forwards'
            });
        }, 100);
    });
    
    // 页面加载时初始化第一个轮播项
    setTimeout(function() {
        $('.carousel-item.active .slider-text-content').css({
            'animation': 'fadeInUp 1s ease-out forwards'
        });
    }, 500);
});

})(jQuery);
