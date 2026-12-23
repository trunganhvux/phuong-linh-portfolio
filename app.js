const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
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
 all('#work a').forEach(b=>observer.observe(b))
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
