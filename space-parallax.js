$(window).bind('scroll', function(e) {
    parallaxScroll();
});

function parallaxScroll() {
    var scrolled = $(window).scrollTop();
    
    $('.stars-far').css('top', (0 - (scrolled * 0.1)) + 'px');
    $('.stars-mid').css('top', (0 - (scrolled * 0.2)) + 'px');
    $('.stars-near').css('top', (0 - (scrolled * 0.3)) + 'px');
    
    $('.nebula-1').css('top', (0 - (scrolled * 0.35)) + 'px');
    $('.nebula-2').css('top', (0 - (scrolled * 0.45)) + 'px');
    
    $('.planet-1').css('top', (0 - (scrolled * 0.5)) + 'px');
    $('.planet-2').css('top', (0 - (scrolled * 0.6)) + 'px');
    $('.planet-3').css('top', (0 - (scrolled * 0.55)) + 'px');
    
    $('.asteroid-1').css('top', (100 - (scrolled * 0.75)) + 'px');
    $('.asteroid-2').css('top', (300 - (scrolled * 0.85)) + 'px');
    $('.asteroid-3').css('top', (250 - (scrolled * 0.65)) + 'px');
    $('.asteroid-4').css('top', (180 - (scrolled * 0.9)) + 'px');
    $('.asteroid-5').css('top', (450 - (scrolled * 0.7)) + 'px');
    
    $('.satellite-1').css({
        'top': (350 - (scrolled * 0.95)) + 'px',
        'right': (20 + (scrolled * 0.05)) + '%'
    });
    $('.satellite-2').css({
        'top': (180 - (scrolled * 0.88)) + 'px',
        'left': (35 - (scrolled * 0.03)) + '%'
    });
    
    $('.comet-1').css({
        'top': (400 - (scrolled * 1.1)) + 'px',
        'left': (18 + (scrolled * 0.08)) + '%'
    });
    $('.comet-2').css({
        'top': (550 - (scrolled * 1.05)) + 'px',
        'right': (25 - (scrolled * 0.06)) + '%'
    });
    
    $('.space-debris-1').css('top', (120 - (scrolled * 0.8)) + 'px');
    $('.space-debris-2').css('top', (400 - (scrolled * 0.82)) + 'px');
    $('.space-debris-3').css('top', (600 - (scrolled * 0.78)) + 'px');
    
    var titleOpacity = 1 - (scrolled / 500);
    if (titleOpacity < 0) titleOpacity = 0;
    $('.main-title').css('opacity', titleOpacity);
    
    var horizontalOffset = Math.sin(scrolled * 0.001) * 20;
    $('.asteroid-2').css('left', 'calc(12% + ' + horizontalOffset + 'px)');
    $('.asteroid-4').css('right', 'calc(30% + ' + (-horizontalOffset) + 'px)');
}

$(document).ready(function() {
    parallaxScroll();
    
    $('html').css('scroll-behavior', 'smooth');
    
    setInterval(function() {
        var time = Date.now() * 0.001;
        
        $('.planet-1').css('transform', 'translateY(' + Math.sin(time * 0.5) * 10 + 'px)');
        $('.planet-2').css('transform', 'translateY(' + Math.sin(time * 0.7) * 8 + 'px)');
        $('.planet-3').css('transform', 'translateY(' + Math.sin(time * 0.4) * 12 + 'px)');
    }, 50);
});

$(document).mousemove(function(e) {
    var mouseX = e.pageX / $(window).width() - 0.5;
    var mouseY = e.pageY / $(window).height() - 0.5;
    
    if ($(window).scrollTop() < $(window).height()) {
        $('.stars-far').css('transform', 'translate(' + (mouseX * 20) + 'px, ' + (mouseY * 20) + 'px)');
        $('.stars-mid').css('transform', 'translate(' + (mouseX * 40) + 'px, ' + (mouseY * 40) + 'px)');
        $('.stars-near').css('transform', 'translate(' + (mouseX * 60) + 'px, ' + (mouseY * 60) + 'px)');
    }
});
