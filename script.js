// script.js - lightweight interactions
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  console.log('Contact form (demo):', data);
  alert('Thanks ' + (data.name||'friend') + '! This is a demo contact form — check console.');
});

// Basic Q6-style event capture (click/view) demo - logs events to console
(function(){
  function logEvent(type, el){
    const t = new Date().toISOString();
    console.log({timestamp:t, type:type, tag:el.tagName.toLowerCase(), id:el.id||null, classes:el.className||null, text: (el.innerText||'').slice(0,80)});
  }
  document.addEventListener('click', function(e){ logEvent('click', e.target); });
  document.addEventListener('mouseover', function(e){ /* minimal view sampling */ });
})();
