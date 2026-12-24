(function(){
  'use strict';
  /* меню */
  var dr=document.querySelector('[data-drawer]'),op=document.querySelector('[data-open-drawer]'),
      cl=document.querySelector('[data-close-drawer]'),last=null;
  function open(){ if(!dr)return; last=document.activeElement; dr.hidden=false;
    document.body.style.overflow='hidden'; var f=dr.querySelector('a,button'); if(f)f.focus(); }
  function close(){ if(!dr||dr.hidden)return; dr.hidden=true; document.body.style.overflow='';
    if(last&&last.focus)last.focus(); }
  if(op)op.addEventListener('click',open);
  if(cl)cl.addEventListener('click',close);
  if(dr)dr.addEventListener('click',function(e){ if(e.target===dr)close(); });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape')close();
    if(e.key==='Tab'&&dr&&!dr.hidden){
      var f=dr.querySelectorAll('a,button'),first=f[0],lastEl=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();lastEl.focus();}
      else if(!e.shiftKey&&document.activeElement===lastEl){e.preventDefault();first.focus();}
    }
  });
  /* оценка сложности спила */
  var cx=document.querySelector('[data-cx]');
  if(cx){
    var hEl=cx.querySelector('[data-h]'),hV=cx.querySelector('[data-hv]'),
        near=[].slice.call(cx.querySelectorAll('input[name="near"]')),
        tiltSel='input[name="tilt"]:checked',stateSel='input[name="state"]:checked',
        cat=cx.querySelector('[data-cat]'),met=cx.querySelector('[data-met]'),
        list=cx.querySelector('[data-list]'),sum=cx.querySelector('[data-sum]');
    function calc(){
      var h=parseInt(hEl.value,10), sc=0, measures=[];
      hV.textContent=h+' м';
      if(h>12)sc+=1; if(h>20)sc+=1;
      var picked=near.filter(function(i){return i.checked;}).map(function(i){return i.value;});
      sc+=Math.min(picked.length,3);
      var tilt=cx.querySelector(tiltSel)||{value:'no'}, state=cx.querySelector(stateSel)||{value:'live'};
      if(tilt.value==='mid')sc+=1; if(tilt.value==='big')sc+=2;
      if(state.value==='dry')sc+=1; if(state.value==='bad')sc+=2;
      var name,method;
      if(sc<=2){ name='Простая'; method='Валка целиком в свободную зону: ствол ложится на подготовленную площадку.'; }
      else if(sc<=5){ name='Средняя'; method='Спил по частям с оттяжкой: части уходят в заданную сторону, зона под деревом освобождается.'; }
      else { name='Сложная'; method='Работа с промышленным альпинистом: подъём по стволу, снятие частей на страховке, спуск на верёвках.'; }
      cat.textContent=name; met.textContent=method;
      if(h>12)measures.push('Высота больше 12 м — нужен подъём по стволу и страховка.');
      if(h>20)measures.push('Высота больше 20 м — работаем по секциям, каждая часть спускается отдельно.');
      if(picked.length)measures.push('Рядом: '+picked.join(', ')+' — зона освобождается, части уводим от объектов.');
      if(tilt.value!=='no')measures.push('Наклон ствола — сначала оттяжка, потом рез.');
      if(state.value==='dry')measures.push('Сухое дерево — проверяем сучья, снимаем их по одному.');
      if(state.value==='bad')measures.push('Аварийное состояние — разбор от вершины, без удара о землю.');
      if(!measures.length)measures.push('Свободная площадка: достаточно валки целиком.');
      list.innerHTML=measures.map(function(m){return '<li>'+m+'</li>';}).join('');
      sum.textContent='Предварительная оценка по '+h+' м. Точный план — после осмотра на месте или по фото.';
    }
    cx.addEventListener('input',calc); cx.addEventListener('change',calc); calc();
  }
  /* форма: собираем текст заявки */
  var fm=document.querySelector('[data-form]');
  if(fm){
    fm.addEventListener('submit',function(e){
      e.preventDefault();
      var g=function(n){var el=fm.querySelector('[name="'+n+'"]');return el?el.value.trim():'';};
      var txt='Заявка на спил дерева.\nИмя: '+(g('name')||'—')+'\nТелефон: '+(g('tel')||'—')+
        '\nАдрес: '+(g('addr')||'—')+'\nЧто нужно: '+(g('msg')||'—');
      var ok=fm.querySelector('[data-ok]');
      function done(){ if(ok){ok.textContent='Текст заявки скопирован. Вставьте его в Viber или Telegram — откроем чат.';ok.setAttribute('data-show','');} }
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(done,function(){fallback(txt);done();});
      } else { fallback(txt); done(); }
      function fallback(t){ var a=document.createElement('textarea'); a.value=t; document.body.appendChild(a); a.select();
        try{document.execCommand('copy');}catch(err){} document.body.removeChild(a); }
    });
  }
})();
