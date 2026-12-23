const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const headings=all('article h2'),links=all('nav a'),menu=$('#menu'),aside=$('aside'),viewer=$('#viewer')
let selected=-1
function update(){
 const range=document.documentElement.scrollHeight-innerHeight
 $('#progress').style.transform='scaleX('+Math.min(1,scrollY/Math.max(range,1))+')'
 const active=scrollY>=range-3?links.length-1:Math.max(0,headings.findLastIndex(h=>h.getBoundingClientRect().top<=130))
 if(active===selected)return
 selected=active
 links.forEach((el,i)=>i===selected?el.setAttribute('aria-current','location'):el.removeAttribute('aria-current'))
 if(innerWidth>900){
 const a=links[selected],box=$('.index')
 if(a.offsetTop<box.scrollTop||a.offsetTop+a.offsetHeight>box.scrollTop+box.clientHeight)box.scrollTop=a.offsetTop-80
 }
}
function toggleMenu(open){
 aside.classList.toggle('open',open)
 menu.textContent=open?'Đóng ×':'Mục lục ☰'
 menu.setAttribute('aria-expanded',open)
}
menu.onclick=()=>toggleMenu(!aside.classList.contains('open'))
links.forEach(a=>a.onclick=()=>toggleMenu(false))
onkeydown=e=>{if(e.key==='Escape')toggleMenu(false)}
function zoom(){
 const big=$('.pages').classList.toggle('big')
 $('.zoom').textContent=big?'Thu nhỏ':'Phóng to'
 if(big)$('.box').scrollLeft=($('.box').scrollWidth-innerWidth)/2
}
$('.zoom').onclick=zoom
$('.close').onclick=()=>viewer.close()
all('.pic').forEach(b=>b.onclick=()=>{
 const img=b.querySelector('img').cloneNode()
 img.loading='eager'
 img.removeAttribute('width');img.removeAttribute('height')
 img.onclick=zoom
 $('.pages').classList.remove('big')
 $('.zoom').textContent='Phóng to'
 $('.pages').replaceChildren(img)
 viewer.showModal()
 $('.box').scrollTo(0,0)
})
addEventListener('scroll',update,{passive:true})
addEventListener('resize',update)
addEventListener('pageshow',update)
document.fonts.ready.then(update)
new ResizeObserver(update).observe(document.body)
