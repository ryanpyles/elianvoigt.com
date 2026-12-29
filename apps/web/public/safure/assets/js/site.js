/* Siratu tester. Plain romanization in, Siratu out, set with the shipped fonts. */
(function(){
  'use strict';
  function init(root){
    var inp=root.querySelector('input[type=text]'),
        out=root.querySelector('.out'),
        stage=root.querySelector('.stage'),
        dir='v',reg='f';
    function draw(){
      out.textContent=inp.value||'';
      out.className='out '+dir+(reg==='c'?' c':'');
      stage.classList.toggle('hz',dir==='h');
    }
    function wire(group,fn){
      var bs=root.querySelectorAll('[data-g="'+group+'"] button');
      Array.prototype.forEach.call(bs,function(b){
        b.addEventListener('click',function(){
          Array.prototype.forEach.call(bs,function(x){x.setAttribute('aria-pressed','false')});
          b.setAttribute('aria-pressed','true'); fn(b.getAttribute('data-v')); draw();
        });
      });
    }
    wire('dir',function(v){dir=v});
    wire('reg',function(v){reg=v});
    inp.addEventListener('input',draw);
    var used=false; inp.addEventListener('focus',function(){used=true});
    Array.prototype.forEach.call(root.querySelectorAll('[data-k]'),function(b){
      b.addEventListener('click',function(){
        var a=inp.selectionStart,z=inp.selectionEnd;
        if(!used){a=z=inp.value.length;used=true}
        inp.setRangeText(b.getAttribute('data-k'),a,z,'end');
        inp.focus(); draw();
      });
    });
    draw();
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-tester]'),init);

  /* origin page: highlight current section in the contents list */
  var toc=document.querySelectorAll('.toc a');
  if(toc.length&&'IntersectionObserver' in window){
    var map={};Array.prototype.forEach.call(toc,function(a){map[a.getAttribute('href').slice(1)]=a});
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){Array.prototype.forEach.call(toc,function(a){a.classList.remove('on')});var a=map[e.target.id];if(a)a.classList.add('on')}
      });
    },{rootMargin:'-80px 0px -70% 0px'});
    Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el)});
  }
})();
