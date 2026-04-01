
const visitorId=1;

async function loadLogs(){
const res=await fetch(`http://localhost:3000/activities/${visitorId}`);
const data=await res.json();
let html='';
data.forEach(a=>{
html+=`<div class="card"><p>${a.activity}</p></div>`;
});
document.getElementById('logs').innerHTML=html;
}

async function addActivity(){
const text=document.getElementById('activity').value;
await fetch('http://localhost:3000/activities',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({visitor_id:visitorId,activity:text})
});
loadLogs();
}

loadLogs();
