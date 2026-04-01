
const token=localStorage.getItem('token');

async function load(){
const res=await fetch('http://localhost:3000/visitors');
const data=await res.json();
let html='';
data.forEach(v=>{
html+=`<div class="card"><h3>${v.name}</h3><p>${v.purpose}</p></div>`;
});
document.getElementById('list').innerHTML=html;
}

async function addVisitor(){
const name=document.getElementById('name').value;
const contact=document.getElementById('contact').value;
const purpose=document.getElementById('purpose').value;
const host=document.getElementById('host').value;

await fetch('http://localhost:3000/visitors',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({name,contact,purpose,host})
});
load();
}

load();
