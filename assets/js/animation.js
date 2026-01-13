document.addEventListener('DOMContentLoaded',()=>{
document.querySelectorAll('[data-anim]').forEach(el=>{
el.classList.add(el.dataset.anim)
})
})