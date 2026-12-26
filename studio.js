const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const projects=[
 ['Banyan House','Residential','Surat','A house around a tree','The brief begins with a mature banyan and a family that wants to spend afternoons outdoors. The upper floor reaches beyond the glass below, extending the shade of the tree towards a shallow pool.','Behind the teak screen, a narrow passage becomes a lookout into the canopy. The angle of the fins shifts the view with every step.','A concrete villa and a spreading banyan at twilight','Sunlight falling between timber screens','New home'],
 ['Teak Court','Interiors','Ahmedabad','A courtyard for two rooms','A family wanted to cook, read and gather around the garden, even in the hottest weeks of the year. The plan gives the sitting room and dining table a shared edge of glass.','Teak carries the eye from one room into the next. A low table keeps the garden in view when everyone sits down.','Sunlit modern living room overlooking a courtyard','Timber dining table beside a courtyard','Interiors'],
 ['Brick Fold','Commercial','Surat','A veil of fired clay','An office facing a busy street needs daylight and a measure of privacy. A second skin of local brick sits beyond the windows, its openings aligned with the spaces inside.','On the stair, the screen casts a moving pattern across bare plaster. From the street, the same bricks give the building a quiet, continuous face.','An office behind patterned terracotta brickwork','A stair beside a perforated brick screen','Commercial'],
 ['Mist Pavilion','Commercial','The Dangs','Rooms at the forest edge','A small retreat follows the contour of a hillside. A long sheltered walk connects the rooms, opening at intervals to views across the water.','Inside, broad timber shutters frame a patch of green. In the monsoon, the covered threshold gives guests a dry place to sit and watch the rain.','A hillside retreat with a reflecting pool','A guest room looking out towards the hills','Commercial']
];
const arrow='<svg class="diagonal" aria-hidden="true"><use href="#arr"/></svg>';
const title=i=>projects[i][0].replace(/ (\S+)$/,' <em>$1</em>');
const label=i=>projects[i][1]+' &nbsp; / &nbsp; '+projects[i][2]+', India';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function enter(el){if(!reduce.matches)el.animate([{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:520,easing:'ease-out'})}
let current=0;
projects.forEach(([name,category,city,,,,alt],i)=>{
 if(i) $('.scenery').insertAdjacentHTML('beforeend','<img class="scene" aria-hidden="true" alt="'+alt+'" src="assets/'+i+'.webp">');
 const thumb=document.createElement('button');
 thumb.setAttribute('aria-label','Show '+name);thumb.setAttribute('aria-pressed',i===0);
 thumb.innerHTML='<img alt="" src="assets/t'+i+'.webp">';
 thumb.onclick=()=>slide(i);$('.thumbs').append(thumb);
 const card=document.createElement('button');card.className='card';card.dataset.category=category;
 card.innerHTML='<span class="picture"><img loading="lazy" src="assets/'+i+'.webp" alt="'+alt+'"></span><span class="row"><strong>'+title(i)+'</strong>'+arrow+'</span><span class="micro">'+label(i)+'</span>';
 card.onclick=()=>showStory(i);$('.cards').append(card);
});
function slide(i){
 i=(i+projects.length)%projects.length;
 if(i===current)return;current=i;
 all('.scene').forEach((x,j)=>{x.classList.toggle('active',i===j);x.setAttribute('aria-hidden',i!==j)});
 all('.thumbs button').forEach((x,j)=>x.setAttribute('aria-pressed',i===j));
 $('#now').textContent='0'+(i+1);$('.scale b').style.transform='translateX('+i*100+'%)';
 $('h1').innerHTML=title(i);$('.caption .meta').innerHTML=label(i);enter($('#announce'));
}
$('.next').onclick=()=>slide(current+1);$('.prev').onclick=()=>slide(current-1);
$('.open').onclick=()=>showStory(current);
function menu(on){$('.menu').setAttribute('aria-expanded',on);$('nav').classList.toggle('visible',on)}
$('.menu').onclick=()=>menu(!$('nav').classList.contains('visible'));
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))menu(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false);
 if($('dialog[open]')||$('#home').getBoundingClientRect().bottom<innerHeight/2)return;
 if(e.key==='ArrowRight')slide(current+1);
 if(e.key==='ArrowLeft')slide(current-1);
});
let point;
$('#home').addEventListener('touchstart',e=>{point=e.touches[0]},{passive:true});
$('#home').addEventListener('touchend',e=>{
 if(!point)return;
 const dx=e.changedTouches[0].clientX-point.clientX,dy=e.changedTouches[0].clientY-point.clientY;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)slide(current+(dx<0?1:-1));
 point=null;
});
all('#filters button').forEach(b=>b.onclick=()=>{
 all('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 all('.card').forEach(c=>{c.hidden=b.textContent!=='All'&&c.dataset.category!==b.textContent;if(!c.hidden)enter(c)});
});
const story=$('#story'),project=$('#project');
function showStory(i){
 const [name,cat,city,headline,first,last,alt,detail]=projects[i],next=(i+1)%projects.length;
 story.innerHTML='<div class="cover"><img src="assets/'+i+'.webp" alt="'+alt+'"><div class="micro meta">Concept 0'+(i+1)+' &nbsp; / &nbsp; '+city+'</div><h2 id="projectName">'+title(i)+'</h2></div>'+
 '<div class="study wrap"><div><div class="micro meta">'+cat+' study</div><h3>'+headline+'</h3><p>'+first+'</p><br><p>'+last+'</p><button class="pill">Plan a similar project '+arrow+'</button><p class="fine">Imagined project · AI visuals · Not built work</p></div><img alt="'+detail+'" src="assets/d'+i+'.webp"></div>'+
 '<button class="nextStory">Next study &nbsp; / &nbsp; <em>'+projects[next][0]+'</em> ↗</button>';
 if(i===0){
  $('.nextStory').insertAdjacentHTML('beforebegin','<section class="lightStudy"><div class="micro meta">Light study &nbsp; / &nbsp; 01</div><h3>A day at <em>Banyan House.</em></h3><div class="compare"><img src="assets/0.webp" alt="The house at dusk"><img class="morning" src="assets/morning.webp" alt="The same concept in morning light"><span>Morning</span><span>Dusk</span><div class="handle" aria-hidden="true"><b>↔</b></div><input type="range" min="0" max="100" value="46" aria-label="Morning light percentage"></div><p class="fine">Drag to compare two imagined views of the same façade.</p></section>');
  $('.compare input').oninput=e=>$('.compare').style.setProperty('--cut',e.target.value+'%');
 }
 $('.nextStory').onclick=()=>showStory(next);$('.study button').onclick=()=>plan(i);
 if(!project.open)project.showModal();
 story.scrollTop=0;$('#project .close').focus({preventScroll:true});enter(story);
}
all('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
all('#approach details').forEach((d,i)=>d.addEventListener('toggle',()=>{
 if(!d.open)return;
 all('#approach details').filter(x=>x!==d).forEach(x=>x.open=false);
 const img=$('.processPic img');img.src='assets/d'+i+'.webp';img.alt=projects[i][7];enter(img);
}));
const form=$('form'),brief=$('#brief'),out=$('output'),fields=all('fieldset');
let stage,reference;
function go(n){
 stage=n;
 fields.forEach((el,j)=>{el.hidden=n!==j});
 $('#step').textContent='Project planner  /  0'+(n+1)+' of 03';
 $('#back').hidden=!n;$('#advance').textContent=['Continue →','Preview brief →','Download brief ↓'][n];
 if(n===2){
  const d=Object.fromEntries(new FormData(form));
  out.textContent=['Project: '+d.type,'Location: '+d.city.trim(),d.area&&'Area: '+d.area+' sq ft','Start: '+d.time,'Budget: '+d.budget,reference&&'Concept reference: '+reference,d.notes.trim()&&'Priorities: '+d.notes.trim()].filter(Boolean).join('\n');
  $('#copy').textContent='Copy brief';
 }
 enter(fields[n]);brief.scrollTop=0;
 const legend=fields[n].querySelector('legend');legend.tabIndex=-1;legend.focus({preventScroll:true})
}
function plan(i){
 reference=Number.isInteger(i)?projects[i][0]:'';
 if(reference)form.elements.type.value=projects[i][8];
 brief.showModal();go(0);
}
all('.start').forEach(b=>b.onclick=()=>plan());
$('#back').onclick=()=>go(stage-1);
form.onsubmit=e=>{
 e.preventDefault();
 if(stage<2)return go(stage+1);
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([out.textContent],{type:'text/plain;charset=utf-8'}));a.download='Project-brief.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);
};
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(out.textContent);$('#copy').textContent='Copied ✓'}
 catch{window.getSelection().selectAllChildren(out);$('#copy').textContent='Text selected • choose Copy'}
};
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('reveal');observer.unobserve(entry.target)}}));
all('.wrap h2,.card,#studio img,.approachGrid').forEach(el=>observer.observe(el));
