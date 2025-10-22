(function(){
  // Attach menu behavior per header instance so multiple pages/headers work reliably
  function createBackdrop(){
    var d = document.createElement('div');
    d.className = 'nav-backdrop';
    return d;
  }

  function setupHeader(h){
    if(!h) return;
    var burger = h.querySelector('.burger');
    var nav = h.querySelector('nav');
    if(!burger || !nav) return;

    var backdrop = createBackdrop();
    var lastFocused = null;

    function openMenu(){
      h.classList.add('nav-open');
      burger.setAttribute('aria-expanded', 'true');
      // append backdrop to body (single backdrop per open header)
      document.body.appendChild(backdrop);
      // focus first link inside this nav
      var first = nav.querySelector('a');
      if(first){
        lastFocused = document.activeElement;
        first.focus();
      }
      document.addEventListener('keydown', onKeyDown);
    }

    function closeMenu(){
      h.classList.remove('nav-open');
      burger.setAttribute('aria-expanded', 'false');
      if(backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
      if(lastFocused && lastFocused.focus) lastFocused.focus();
      document.removeEventListener('keydown', onKeyDown);
    }

    function toggleMenu(){
      if(h.classList.contains('nav-open')){
        closeMenu();
      } else {
        openMenu();
      }
    }

    function onBackdropClick(){
      closeMenu();
    }

    function onKeyDown(e){
      if(e.key === 'Escape' || e.key === 'Esc'){
        closeMenu();
        return;
      }
      // basic focus trap within this header's nav
      if(e.key === 'Tab' && h.classList.contains('nav-open')){
        var focusable = Array.prototype.slice.call(nav.querySelectorAll('a, button'));
        if(focusable.length === 0) return;
        var first = focusable[0];
        var last = focusable[focusable.length -1];
        if(e.shiftKey && document.activeElement === first){
          e.preventDefault();
          last.focus();
        } else if(!e.shiftKey && document.activeElement === last){
          e.preventDefault();
          first.focus();
        }
      }
    }

    backdrop.addEventListener('click', onBackdropClick);
    burger.addEventListener('click', toggleMenu);
  }

  function init(){
    var headers = document.querySelectorAll('header');
    headers.forEach(setupHeader);
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
