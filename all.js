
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





const labels = document.querySelectorAll(".accordion-item__label");
const tabs = document.querySelectorAll(".accordion-tab");

function toggleShow() {
	const target = this;
	const item = target.classList.contains("accordion-tab")
		? target
		: target.parentElement;
	const group = item.dataset.actabGroup;
	const id = item.dataset.actabId;

	tabs.forEach(function(tab) {
		if (tab.dataset.actabGroup === group) {
			if (tab.dataset.actabId === id) {
				tab.classList.add("accordion-active");
			} else {
				tab.classList.remove("accordion-active");
			}
		}
	});

	labels.forEach(function(label) {
		const tabItem = label.parentElement;

		if (tabItem.dataset.actabGroup === group) {
			if (tabItem.dataset.actabId === id) {
				tabItem.classList.add("accordion-active");
			} else {
				tabItem.classList.remove("accordion-active");
			}
		}
	});
}

labels.forEach(function(label) {
	label.addEventListener("click", toggleShow);
});

tabs.forEach(function(tab) {
	tab.addEventListener("click", toggleShow);
});
