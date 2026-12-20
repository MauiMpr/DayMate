const $=id=>document.getElementById(id);
const KEY='daymate-pwa-v1';
const dateNow=()=>new Date().toLocaleDateString('en-CA');
let state={tasks:[{id:1,title:'Plan my day',done:false},{id:2,title:'Check important messages',done:false},{id:3,title:'Go for a walk',done:false}],events:[],water:0,notes:'',reminderTime:'09:00'};
try{state={...state,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
function save(){localStorage.setItem(KEY,JSON.stringify(state));render()}
function esc(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function render(){
 const done=state.tasks.filter(t=>t.done).length,p=state.tasks.length?Math.round(done/state.tasks.length*100):0;
 $('progressText').textContent=p+'% complete';$('countText').textContent=`${done} of ${state.tasks.length}`;$('progressBar').style.width=p+'%';
 $('tasks').innerHTML=state.tasks.map(t=>`<div class="task"><input type="checkbox" data-check="${t.id}" ${t.done?'checked':''}><label class="${t.done?'done':''}">${esc(t.title)}</label><button class="delete" data-delete="${t.id}">Delete</button></div>`).join('');
 $('waterCount').textContent=`${state.water} / 8 glasses`;$('notesText').value=state.notes;$('reminderTime').value=state.reminderTime;
 const todays=state.events.filter(e=>e.date===dateNow()).sort((a,b)=>a.time.localeCompare(b.time));
 $('todayEvents').innerHTML=todays.length?todays.map(e=>`<div class="event">🗓 ${esc(e.time)} · ${esc(e.title)}</div>`).join(''):'Nothing scheduled today.';
 const sorted=[...state.events].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 $('events').innerHTML=sorted.length?sorted.map(e=>`<div class="event row"><div><b>${esc(e.title)}</b><div class="muted">${esc(e.date)} · ${esc(e.time)}</div></div><button class="delete" data-event-delete="${e.id}">Delete</button></div>`).join(''):'<p class="muted">No events yet.</p>';
 $('reminderStatus').textContent=state.reminderTime?`Preferred reminder time: ${state.reminderTime}`:'No reminder configured';
}
document.querySelectorAll('nav button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('nav button,.panel').forEach(x=>x.classList.remove('active'));b.classList.add('active');$(b.dataset.tab).classList.add('active')}));
$('addTask').onclick=()=>{let v=$('taskInput').value.trim();if(!v)return;state.tasks.push({id:Date.now(),title:v,done:false});$('taskInput').value='';save()};
$('taskInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('addTask').click()});
$('tasks').addEventListener('change',e=>{let id=Number(e.target.dataset.check);if(id){let t=state.tasks.find(t=>t.id===id);if(t)t.done=e.target.checked;save()}});
$('tasks').addEventListener('click',e=>{let id=Number(e.target.dataset.delete);if(id){state.tasks=state.tasks.filter(t=>t.id!==id);save()}});
$('waterPlus').onclick=()=>{state.water=Math.min(8,state.water+1);save()};$('waterMinus').onclick=()=>{state.water=Math.max(0,state.water-1);save()};
$('addEvent').onclick=()=>{let title=$('eventInput').value.trim(),date=$('eventDate').value,time=$('eventTime').value;if(!title||!date||!time){alert('Please enter an event, date and time.');return}state.events.push({id:Date.now(),title,date,time});$('eventInput').value='';save()};
$('events').addEventListener('click',e=>{let id=Number(e.target.dataset.eventDelete);if(id){state.events=state.events.filter(x=>x.id!==id);save()}});
$('notesText').addEventListener('input',e=>{state.notes=e.target.value;localStorage.setItem(KEY,JSON.stringify(state))});
$('saveReminder').onclick=()=>{state.reminderTime=$('reminderTime').value;save();alert('Reminder preference saved. For reliable scheduled notifications, a native app build is recommended.')};
$('enableNotifications').onclick=async()=>{if(!('Notification'in window)){alert('This browser does not support notifications.');return}let p=await Notification.requestPermission();alert(p==='granted'?'Notifications allowed. Note: background scheduling is not guaranteed in a browser.':'Notification permission was not granted.')};
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
if(!localStorage.getItem('daymate-install-tip-dismissed'))$('installTip').hidden=false;
$('installTip').addEventListener('click',()=>{$('installTip').hidden=true;localStorage.setItem('daymate-install-tip-dismissed','1')});
render();if(!$('eventDate').value)$('eventDate').value=dateNow();