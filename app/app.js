$(window).scroll(function () { 
    if ($(this).scrollTop() > 150) {
        $('.menu').addClass('change-menu');
    }
    else{
        $('.menu').removeClass('change-menu');
    }
})

let arrow=document.querySelector('.muiten');
window.addEventListener('scroll', function(){
  if (window.pageYOffset>120) {
      arrow.classList.add('hienarr');
  }
  else{
      arrow.classList.remove('hienarr');
  }
})
