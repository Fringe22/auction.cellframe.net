
    $('a.button').on('click', function(){
    $('a.button').removeClass('active');
    $('a.button').removeClass('button1');
    $('a.button').removeClass('hover');
    $('a.button').addClass('tab');
    $(this).removeClass('tab');
    $(this).addClass('active');
});
$(function() {
    $('#nav-icon1').click(function(){
        $(this).toggleClass('open');
    });
});
$(function() {
    $('#nav-icon1-mobile').click(function(){
        $(this).toggleClass('open');
    });
});


document.getElementById('nav-icon1').addEventListener("click", hiddenCloseclick);
	function hiddenCloseclick() {
	let x = document.getElementById('headersID');
      if (x.style.opacity == "0"){
	  x.style.opacity = "1";
	  } else {
	 x.style.opacity = "0"}
    };


document.getElementById('nav-icon1-mobile').addEventListener("click", hiddenCloseclick2);
function hiddenCloseclick2() {
let y = document.getElementById('headersID-mobile');
    if (y.style.opacity == "0"){
    y.style.opacity = "1";
    } else {
    y.style.opacity = "0"}
};


var b = document.getElementById('overlay');
function swa(){
	b.style.visibility = 'visible';
	b.style.opacity = '1';
	b.style.transition = 'all 0.7s ease-out 0s';
}
function swa2(){
	b.style.visibility = 'hidden';
	b.style.opacity = '0';
}


var acc = document.getElementsByClassName("accordion-menu");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {

    var panel = document.getElementById('headersID-mobile');;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    } 
  });
}

var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    } 
  });
}

