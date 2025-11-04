document.addEventListener('DOMContentLoaded', function(){
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('siteNav');
  if(toggle){ toggle.addEventListener('click', function(){ nav.classList.toggle('show'); }); }
  var sections = document.querySelectorAll('main section');
  var navLinks = document.querySelectorAll('.site-nav a');
  function onScroll(){
    var scrollPos = window.scrollY || window.pageYOffset;
    sections.forEach(function(sec){
      var top = sec.offsetTop - 120;
      var bottom = top + sec.offsetHeight;
      var id = sec.getAttribute('id');
      if(scrollPos >= top && scrollPos < bottom){
        navLinks.forEach(function(a){ a.classList.remove('active'); });
        var link = document.querySelector('.site-nav a[href="#' + id + '"]');
        if(link) link.classList.add('active');
      }
    });
    var reveals = document.querySelectorAll('.reveal');
    reveals.forEach(function(r){
      var rect = r.getBoundingClientRect();
      if(rect.top < window.innerHeight - 80){ r.classList.add('visible'); }
    });
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  var animated=false;
  function animateSkills(){
    if(animated) return;
    var skills = document.getElementById('skills');
    if(!skills) return;
    var rect = skills.getBoundingClientRect();
    if(rect.top < window.innerHeight - 80){
      document.querySelectorAll('.fill').forEach(function(f){
        var w = f.getAttribute('data-width') || '80%';
        f.style.width = w;
      });
      animated = true;
    }
  }
  animateSkills();
  window.addEventListener('scroll', animateSkills);
});

function handleContact(e){
  e.preventDefault();
  var name=document.getElementById('name').value.trim();
  var email=document.getElementById('email').value.trim();
  var msg=document.getElementById('message').value.trim();
  if(!name||!email||!msg){ alert('Please fill all fields.'); return; }
  alert('Thank you, ' + name + '! Message is a demo — please email: 24amtics417@gmail.com');
  document.getElementById('contactForm').reset();
}
