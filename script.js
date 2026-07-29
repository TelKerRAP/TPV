
const fields=["tpv","modelo","sim","compania","serie","afiliacion","estado"];
let data=[];
fetch("tpv.json").then(r=>r.json()).then(j=>{data=j;render(null);});
const search=document.getElementById("globalSearch");
search.oninput=()=>find();
document.getElementById("clearBtn").onclick=()=>{search.value='';render(null);}
document.getElementById("copyBtn").onclick=()=>{
 navigator.clipboard.writeText(document.querySelector(".fields").innerText);
 alert("Información copiada");
}
function find(){
 let q=search.value.toLowerCase().trim();
 if(!q){render(null);return;}
 let r=data.find(x=>Object.values(x).join(" ").toLowerCase().includes(q));
 render(r);
}
function render(r){
 const f=document.querySelector(".fields");
 const t=document.getElementById("timeline");
 if(!r){f.innerHTML="<h2>Sin selección</h2>";t.innerHTML="";return;}
 f.innerHTML="<h2>Información</h2>";
 fields.forEach(k=>{
  f.innerHTML+=`<div class='field'><div class='label'>${k.toUpperCase()}</div><div class='value'>${r[k]||"-"}</div></div>`;
 });
 t.innerHTML=r.historia.map(e=>`<div class='event'><div class='date'>${e.fecha}</div><div class='desc'>${e.descripcion}</div></div>`).join("");
}
