
const nav=document.querySelector('.site-nav');
document.querySelector('.menu-toggle')?.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const cd=document.querySelector('[data-countdown]');
if(cd){const target=new Date(cd.dataset.countdown).getTime();const set=(sel,val)=>{const el=cd.querySelector(sel); if(el) el.textContent=String(val).padStart(2,'0')};function tick(){const diff=target-Date.now();if(diff<=0){set('[data-days]',0);set('[data-hours]',0);set('[data-minutes]',0);set('[data-seconds]',0);return;}set('[data-days]',Math.floor(diff/86400000));set('[data-hours]',Math.floor(diff/3600000)%24);set('[data-minutes]',Math.floor(diff/60000)%60);set('[data-seconds]',Math.floor(diff/1000)%60);}tick();setInterval(tick,1000);}
const weatherBox=document.querySelector('[data-weather]');
const codeMap={0:'Klarer Himmel',1:'Überwiegend klar',2:'Teilweise bewölkt',3:'Bewölkt',45:'Nebel',48:'Reifnebel',51:'Leichter Nieselregen',53:'Nieselregen',55:'Starker Nieselregen',61:'Leichter Regen',63:'Regen',65:'Starker Regen',71:'Leichter Schnee',80:'Regenschauer',81:'Regenschauer',82:'Starke Schauer',95:'Gewitter'};
if(weatherBox){
  fetch('https://api.open-meteo.com/v1/forecast?latitude=41.89&longitude=12.89&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FRome')
    .then(r=>r.json()).then(d=>{const c=d.current; weatherBox.querySelector('[data-temp]').textContent=Math.round(c.temperature_2m)+'°C'; weatherBox.querySelector('[data-desc]').textContent=codeMap[c.weather_code]||'Aktuelles Wetter'; weatherBox.querySelector('[data-feels]').textContent=Math.round(c.apparent_temperature)+'°C gefühlt'; weatherBox.querySelector('[data-humidity]').textContent=c.relative_humidity_2m+'% Luftfeuchte'; weatherBox.querySelector('[data-wind]').textContent=Math.round(c.wind_speed_10m)+' km/h Wind'; if(d.daily){weatherBox.querySelector('[data-range]').textContent=Math.round(d.daily.temperature_2m_min[0])+'–'+Math.round(d.daily.temperature_2m_max[0])+'°C heute';}})
    .catch(()=>{weatherBox.querySelector('[data-desc]').textContent='Wetterdaten konnten nicht geladen werden.'});
}
