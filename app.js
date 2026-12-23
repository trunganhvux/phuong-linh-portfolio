const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const box=$('.scroll'),art=$('article'),mobile=matchMedia('(max-width:760px)')
let current='t1',mode='pdf',zoom=100,page=0,imgs=[],reading=true
function scale(v){
 zoom=Math.max(75,Math.min(225,v))
 $('.zoom button:nth-child(2)').textContent=zoom+'%'
 art.style.setProperty('--scale',zoom/100)
}
function draw(m){
 mode=m
 all('[data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode===m))
 if(reading){
 for(const n of ['pdf','word','notes'])$('.'+n).hidden=n!==m
 }
 $('#pages').hidden=m!=='pdf'||!reading
 art.classList.toggle('scan',reading&&m==='pdf')
 scale(100);box.scrollTo(0,0);page=0;update()
}
function show(id,click){
 reading=id.startsWith('t')
 if(reading)current=id
 art.replaceChildren($('#'+id).content.cloneNode(true))
 all('[data-id]').forEach(b=>b.classList.toggle('on',b.dataset.id===id))
 $('#work').classList.toggle('on',reading)
 $('footer').hidden=$('#modes').hidden=!reading
 $('#subject').textContent=reading?'Bài 0'+id.slice(1):''
 if(reading){
 const notes=document.createElement('section');notes.className='notes'
 while(art.firstElementChild!==$('.paper'))notes.append(art.firstChild)
 art.prepend(notes)
 $('#downloads').replaceChildren($('.files'))
 }
 imgs=all('.pdf img')
 draw(mode)
 $('dialog:not(#photo)').showModal()
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)art.animate([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:220})
}
function update(){
 if(!reading||mode!=='pdf')return
 page=Math.max(0,imgs.filter(i=>i.getBoundingClientRect().top<=box.getBoundingClientRect().top+box.clientHeight*.45).length-1)
 $('output').textContent=(page+1)+' / '+imgs.length
 $('#pages button').disabled=!page
 $('#pages button:last-child').disabled=page===imgs.length-1
}
box.onscroll=update
all('#pages button').forEach((b,i)=>b.onclick=()=>{const img=imgs[page+(i?1:-1)];if(img)box.scrollTop+=img.getBoundingClientRect().top-box.getBoundingClientRect().top-15})
all('[data-id]').forEach(b=>b.onclick=()=>show(b.dataset.id,true))
all('[data-mode]').forEach(b=>b.onclick=()=>draw(b.dataset.mode))
all('.zoom button').forEach((b,i)=>b.onclick=()=>{const ratio=box.scrollTop/box.scrollHeight;scale(i===1?100:zoom+(i-1)*25);box.scrollTop=ratio*box.scrollHeight})

$('#close').onclick=()=>$('dialog:not(#photo)').close()
$('dialog:not(#photo)').onclick=e=>{if(e.target===$('dialog:not(#photo)'))$('dialog:not(#photo)').close()}
const obj=$('.object'),folder=$('.folder')
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 obj.onpointermove=e=>{
 const r=obj.getBoundingClientRect()
 folder.style.transform='rotate(-7deg) rotateY('+((e.clientX-r.left)/r.width-.5)*24+'deg) rotateX('+(0.5-(e.clientY-r.top)/r.height)*20+'deg)'
 }
 obj.onpointerleave=()=>folder.style.transform=''
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:520,easing:'ease-out'});observer.unobserve(e.target)}
 }))
 all('#work button').forEach(b=>observer.observe(b))
}

const chapters=all('.slides section'),toc=all('.contents a')
let activeChapter=-1
function trackChapter(){
 const marker=Math.min(innerHeight*.36,260)
 let i=chapters.findLastIndex(el=>el.getBoundingClientRect().top<=marker)
 if(i<0)i=0
 if(i===activeChapter)return
 activeChapter=i
 $('.count').textContent='0'+(i+1)+' / 06'
 $('.meter').style.setProperty('--fraction',(i+1)/chapters.length)
 toc.forEach((link,j)=>j===i?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'))
}
addEventListener('scroll',trackChapter,{passive:true})
addEventListener('resize',trackChapter)
addEventListener('pageshow',trackChapter)
document.fonts.ready.then(trackChapter)
trackChapter()
all('.posters button').forEach(btn=>btn.onclick=()=>{
 const im=btn.querySelector('img')
 $('#photo img').src=im.src
 $('#photo img').alt=im.alt
 $('#photo').showModal()
})
$('#photo').onclick=()=>$('#photo').close()
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const see=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 e.target.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:700,easing:'ease-out'})
 see.unobserve(e.target)
 }))
 all('.campus,.story>div,.posters,.slides section').forEach(el=>see.observe(el))
}
