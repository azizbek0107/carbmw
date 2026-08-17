const body = document.querySelector('body');
const btnmin = document.querySelector('.btnmin');
const btnplus = document.querySelector('.btnplus');
const mone = document.querySelector('.mone');
const nombre = document.querySelector('.nombre');
const bigimg = document.querySelector('.bigimg')
const mainimg = document.querySelectorAll('.mainimg')
const moon = document.querySelector('.moon');
const sun = document.querySelector('.sun');
const darks = document.querySelector(".darks")
const mods = document.querySelector(".mods")
const mode = document.querySelector(".mode")
const exit = document.querySelector(".exit")
let new_namber=1
let prike=200000
nombre.textContent=new_namber
mone.textContent=`${prike}$`
btnplus.addEventListener("click",()=>{
    new_namber++
    nombre.textContent=new_namber
    mone.textContent=`${prike*new_namber}$`
})
btnmin.addEventListener('click', ()=>{
    if(new_namber>1){
        new_namber--
        nombre.textContent=new_namber
        mone.textContent=`${prike*new_namber}$`
    }
})
mainimg.forEach((img)=>{
    img.addEventListener('click' ,()=>{
        bigimg.setAttribute('src' ,img.getAttribute('src'))
    })
})
darks.addEventListener('click',()=>{
    body.classList.toggle('dark')
    moon.classList.toggle('active');
    sun.classList.toggle('active');
})
mods.addEventListener('click', () => {
    mode.classList.toggle('active');
})
exit.addEventListener('click', () => {
    mode.classList.remove('active');
})