  (function(){
    var root=document.documentElement,b=document.getElementById('theme-t'),mq=window.matchMedia('(prefers-color-scheme: dark)');
    try{var saved=localStorage.getItem('study-theme');if(saved)root.setAttribute('data-theme',saved);}catch(e){}
    function isDark(){var t=root.getAttribute('data-theme');return t?t==='dark':mq.matches;}
    function paint(){var d=isDark();b.querySelector('.sun').style.display=d?'block':'none';b.querySelector('.moon').style.display=d?'none':'block';b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');}
    b.addEventListener('click',function(){var n=isDark()?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('study-theme',n);}catch(e){}paint();});
    if(mq.addEventListener)mq.addEventListener('change',paint);
    paint();
  })();

  var slug=function(s){return 't-'+s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');};
  var norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');};
  FAMS.forEach(function(f){f.terms=T.filter(function(t){return t[0]===f.id;});});

  var btn=document.getElementById('fam-btn'),pop=document.getElementById('fam-pop'),val=document.getElementById('fam-val');
  var OPTS=[{id:'all',name:'All families',q:'All of them, one after another'}].concat(FAMS);
  pop.innerHTML=OPTS.map(function(f){
    return '<button type="button" class="opt'+(f.c?' f-'+f.c:'')+'" role="option" data-fam="'+f.id+'" aria-selected="false" tabindex="-1"><span class="dot"></span><span class="opt-main"><span class="opt-title">'+f.name+'</span><span class="opt-desc">'+f.q+'</span></span></button>';
  }).join('');
  var opts=[].slice.call(pop.querySelectorAll('.opt'));

  document.getElementById('toc').innerHTML=CHAPTERS.map(function(c){
    return '<div><h2><a href="#'+c[0]+'">'+c[1]+'</a></h2><ul>'+c[2].map(function(e){return '<li><a href="#'+e[0]+'">'+e[1]+'</a></li>';}).join('')+'</ul></div>';
  }).join('')+'<div><h2><a href="#vocabulary">Vocabulary</a></h2><ul>'+FAMS.map(function(f){
    return '<li class="f-'+f.c+'"><a href="#fam-'+f.id+'"><span class="fdot" aria-hidden="true"></span>'+f.name+'</a></li>';
  }).join('')+'</ul></div>';
  function openPop(){pop.hidden=false;btn.setAttribute('aria-expanded','true');(pop.querySelector('[aria-selected="true"]')||opts[0]).focus();}
  function closePop(focusBtn){pop.hidden=true;btn.setAttribute('aria-expanded','false');if(focusBtn)btn.focus();}

  var TITLES={};CHAPTERS.forEach(function(c){c[2].forEach(function(e){TITLES[e[0]]=e[1];});});
  document.getElementById('list').innerHTML=FAMS.map(function(f){
    return '<section class="fam f-'+f.c+'" id="fam-'+f.id+'" data-fam="'+f.id+'" aria-labelledby="h-'+f.id+'" tabindex="-1"><h2 class="famh" id="h-'+f.id+'"><span class="fdot" aria-hidden="true"></span>'+f.name+'</h2>'+
      '<div class="grid">'+f.terms.map(function(t){
        var rel=t[4].map(function(r){return '<a class="rel" href="#'+slug(r)+'">'+r+'</a>';}).join('');
        var sc=t[5]?TITLES['e'+t[5]]:'';var guide=sc?'<a class="guide" href="#e'+t[5]+'" aria-label="See it in the scene '+sc+'" data-tip="See it in «'+sc+'»"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>':'';
        return '<article class="term" id="'+slug(t[1])+'" tabindex="-1"><div class="th"><h3><span class="fdot" title="'+f.name+'" aria-hidden="true"></span>'+t[1]+'</h3>'+guide+'</div><p>'+t[2]+'</p><div class="viz">'+t[3]+'</div><footer><span class="lbl">See also</span>'+rel+'</footer></article>';
      }).join('')+'</div></section>';
  }).join('');

  var input=document.getElementById('q'),empty=document.getElementById('empty');
  var cards=[].slice.call(document.querySelectorAll('.term'));
  cards.forEach(function(c){c.dataset.q=norm(c.querySelector('h3').textContent+' '+c.querySelector('p').textContent+' '+c.querySelector('.viz').textContent);});
  var sections=[].slice.call(document.querySelectorAll('.fam'));
  var state={q:'',fam:'all'};

  function apply(){
    var shown=0;
    sections.forEach(function(s){
      var famOk=state.fam==='all'||s.dataset.fam===state.fam,any=false;
      [].forEach.call(s.querySelectorAll('.term'),function(c){var ok=famOk&&(!state.q||c.dataset.q.indexOf(state.q)>-1);c.hidden=!ok;if(ok){any=true;shown++;}});
      s.hidden=!any;
    });
    opts.forEach(function(o){o.setAttribute('aria-selected',String(o.dataset.fam===state.fam));});
    val.textContent=OPTS.filter(function(f){return f.id===state.fam;})[0].name;
    empty.hidden=shown!==0;
  }
  function reset(){state.q='';state.fam='all';input.value='';apply();}
  var smooth=function(){return window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';};

  input.addEventListener('input',function(){state.q=norm(input.value.trim());apply();});
  btn.addEventListener('click',function(e){e.stopPropagation();if(pop.hidden)openPop();else closePop();});
  pop.addEventListener('click',function(e){var o=e.target.closest('.opt');if(!o)return;state.fam=o.dataset.fam;apply();closePop(true);});
  pop.addEventListener('keydown',function(e){
    var i=opts.indexOf(document.activeElement);
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();opts[(i+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length].focus();}
    else if(e.key==='Escape'){closePop(true);}
    else if(e.key==='Tab'){closePop();}
  });
  document.addEventListener('click',function(e){if(!pop.hidden&&!e.target.closest('.pick'))closePop();});
  document.getElementById('reset').addEventListener('click',reset);
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href^="#t-"],a[href^="#fam-"]');if(!a)return;
    var el=document.getElementById(a.getAttribute('href').slice(1));if(!el)return;
    e.preventDefault();
    if(el.hidden||el.closest('.fam').hidden)reset();
    el.scrollIntoView({behavior:smooth(),block:'start'});
    el.focus({preventScroll:true});
    el.classList.add('flash');setTimeout(function(){el.classList.remove('flash');},1600);
  });
})();
</script>
