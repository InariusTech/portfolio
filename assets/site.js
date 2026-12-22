document.querySelectorAll('[data-c]').forEach(function(b){b.addEventListener('click',function(){
  var el=document.getElementById(b.dataset.c);
  var pick=function(){getSelection().selectAllChildren(el);b.textContent='Selected'};
  try{navigator.clipboard.writeText(el.textContent).then(function(){b.textContent='Copied'},pick)}catch(e){pick()}
  setTimeout(function(){b.textContent='Copy'},2000)})});
