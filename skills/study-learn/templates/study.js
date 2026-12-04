function hlAll(){
  var re=/("[^"\n]*")|\b(async|await|function|return|const|let|if|else|throw|new|class|interface|implements|extends|constructor|private|public|readonly|import|export|from|type|this|def|for|in|while|try|catch|true|false|null|None|True|False|self|fn|func|let|var)\b|\b(Promise|void|number|string|boolean|[A-Z][A-Za-z]+)\b/g;
  document.querySelectorAll(".code:not([data-hl])").forEach(function(pre){
    pre.setAttribute("data-hl","");
    var w=document.createTreeWalker(pre,NodeFilter.SHOW_TEXT),nodes=[],n;
    while((n=w.nextNode()))if(!n.parentNode.closest(".cm"))nodes.push(n);
    nodes.forEach(function(t){
      var txt=t.nodeValue,frag=document.createDocumentFragment(),last=0,m;
      re.lastIndex=0;
      while((m=re.exec(txt))){
        frag.appendChild(document.createTextNode(txt.slice(last,m.index)));
        var sp=document.createElement("span");
        sp.className=m[1]?"st":m[2]?"kw":"ty";
        sp.textContent=m[0];frag.appendChild(sp);last=re.lastIndex;
      }
      if(last){frag.appendChild(document.createTextNode(txt.slice(last)));t.parentNode.replaceChild(frag,t);}
    });
  });
}
document.addEventListener("click",function(e){
  var a=e.target.closest('a[href^="#"]');if(!a)return;
  var id=decodeURIComponent(a.getAttribute("href").slice(1)),el=id&&document.getElementById(id);if(!el)return;
  e.preventDefault();e.stopPropagation();
  var fam=el.closest(".fam");if(el.hidden||(fam&&fam.hidden)){var r=document.getElementById("reset");if(r)r.click();}
  var bar=document.querySelector(".bar"),off=fam&&bar?bar.offsetHeight+16:16;
  window.scrollTo({top:el.getBoundingClientRect().top+window.pageYOffset-off,behavior:"smooth"});
  if(el.classList.contains("term")){el.classList.add("flash");setTimeout(function(){el.classList.remove("flash");},1600);}
},true);

function buildQuiz(){
  var list=document.getElementById("qlist"),QUIZ=window.QUIZ;if(!list||!QUIZ)return;
  var chev='<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  var tick='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  list.innerHTML=QUIZ.map(function(q,i){
    var title=(document.querySelector("#"+q[4]+" h3")||{}).textContent||"";
    return '<li class="qcard" id="q'+i+'"><h3 id="qh'+i+'">'+q[0]+'</h3><div class="qopts" role="radiogroup" aria-labelledby="qh'+i+'">'+q[1].map(function(o,j){
      return '<label class="qopt"><input type="radio" name="q'+i+'" value="'+j+'"><span>'+o+'</span></label>';
    }).join('')+'</div><p class="qstate" hidden></p><details class="acc qacc"><summary><span>Show answer</span>'+chev+'</summary><div class="acc-body qans"><p class="right">'+tick+'<span>'+q[1][q[2]]+'</span></p><p>'+q[3]+'</p><a class="rel go" href="#'+q[4]+'">Review: '+title+'</a></div></details></li>';
  }).join("");
  var score=document.getElementById("qscore");
  document.getElementById("qcheck").addEventListener("click",function(){
    var good=0,blank=0;
    QUIZ.forEach(function(q,i){
      var card=document.getElementById("q"+i),sel=card.querySelector("input:checked"),st=card.querySelector(".qstate");
      card.querySelectorAll(".qopt").forEach(function(l,j){l.classList.remove("ok","bad");if(j===q[2])l.classList.add("ok");});
      if(!sel){blank++;st.textContent="Not answered";st.className="qstate bad";}
      else if(+sel.value===q[2]){good++;st.textContent="Correct";st.className="qstate ok";}
      else{sel.closest(".qopt").classList.add("bad");st.textContent="Wrong";st.className="qstate bad";}
      st.hidden=false;card.querySelector(".qacc").open=!sel||+sel.value!==q[2];
    });
    score.textContent=good+" of "+QUIZ.length+" correct"+(blank?" ("+blank+" not answered)":"");
  });
  document.getElementById("qreset").addEventListener("click",function(){
    list.querySelectorAll("input").forEach(function(r){r.checked=false;});
    list.querySelectorAll(".qopt").forEach(function(l){l.classList.remove("ok","bad");});
    list.querySelectorAll(".qstate").forEach(function(p){p.hidden=true;});
    list.querySelectorAll(".qacc").forEach(function(d){d.open=false;});
    score.textContent="";
    var t=document.getElementById("test");window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-16,behavior:"smooth"});
  });
  var toc=document.getElementById("toc");
  if(toc)toc.insertAdjacentHTML("beforeend",'<div><h2><a href="#test">Quiz</a></h2><ul><li><a href="#test">10 questions</a></li></ul></div>');
  if(toc&&document.getElementById("map"))toc.insertAdjacentHTML("beforeend",'<div><h2><a href="#map">Topic map</a></h2><ul><li><a href="#map">Everything at a glance</a></li></ul></div>');
  var dd=document.querySelectorAll("#questions .acc.doubt");
  if(toc&&dd.length)toc.insertAdjacentHTML("beforeend",'<div><h2><a href="#questions">Your questions</a></h2><ul><li><a href="#questions">'+dd.length+(dd.length===1?' question':' questions')+'</a></li></ul></div>');
  if(toc&&document.getElementById("recap"))toc.insertAdjacentHTML("beforeend",'<div><h2><a href="#recap">Your recap</a></h2><ul><li><a href="#recap">With corrections</a></li></ul></div>');
  var nn=document.querySelectorAll("#notes .acc.note");
  if(toc&&nn.length)toc.insertAdjacentHTML("beforeend",'<div><h2><a href="#notes">Your notes</a></h2><ul><li><a href="#notes">'+nn.length+(nn.length===1?' note':' notes')+'</a></li></ul></div>');
}
document.addEventListener("DOMContentLoaded",function(){buildQuiz();hlAll();new MutationObserver(hlAll).observe(document.body,{childList:true,subtree:true});});
