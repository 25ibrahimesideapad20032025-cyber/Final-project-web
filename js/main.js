$(document).ready(function() {

  var path = window.location.pathname;
  var page = path.split("/").pop(); 

  $('.navbar-nav .nav-link').each(function() {
    var href = $(this).attr('href');
    if(href === page){
      $(this).addClass('active');
    }
  });

  $('.card').hover(
    function() {
      $(this).addClass('shadow-lg').css('transform', 'scale(1.05)');
    },
    function() {
      $(this).removeClass('shadow-lg').css('transform', 'scale(1)');
    }
  );

});
$('a[href^="#"]').on('click', function(e) {
    e.preventDefault(); 

    var target = this.hash;
    var $target = $(target);

    $('html, body').animate({
        scrollTop: $target.offset().top - 80 
    }, 600); 
});


