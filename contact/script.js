const contacts=[
 {name:'Maria Anders',city:'Berlin',country:'Germany',flag:'de',promoted:false},
 {name:'Ana Trujillo',city:'México D.F.',country:'Mexico',flag:'mx',promoted:false},
 {name:'Antonio Moreno',city:'México D.F.',country:'Mexico',flag:'mx',promoted:true},
 {name:'Thomas Hardy',city:'London',country:'UK',flag:'uk',promoted:false},
];
const tbody=document.querySelector('#contacts tbody');
contacts.forEach(c=>{
  const tr=document.createElement('tr');
  tr.innerHTML=`<td>${c.name}</td><td>${c.city}</td><td><span class="flag flag-${c.flag}"></span>${c.country}</td><td><input type="checkbox" ${c.promoted?'checked':''}/></td>`;
  tbody.appendChild(tr);
});
