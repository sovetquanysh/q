(()=>{
// Каждый объект: мин, макс, старт, расчёт, затем для ru/kk/en: [название, описание, 4 этапа, ползунок, результат]
const O=[
[500,3200,3000,v=>v*0.33,
['⚛️ АЭС','Деление ядер урана греет воду, пар вращает турбину, а она крутит генератор.',['Реактор','Пар','Турбина','Генератор'],'Тепловая мощность, МВт','Электричество, МВт'],
['⚛️ АЭС','Уран ядроларының бөлінуі суды қыздырады, бу турбинаны, ал турбина генераторды айналдырады.',['Реактор','Бу','Турбина','Генератор'],'Жылу қуаты, МВт','Электр қуаты, МВт'],
['⚛️ Nuclear plant','Uranium fission heats water, steam spins a turbine, and the turbine drives a generator.',['Reactor','Steam','Turbine','Generator'],'Thermal power, MW','Electric power, MW']],
[10,200,100,v=>9.81*500*v*0.9/1000,
['💧 ГЭС','Вода из водохранилища падает вниз и вращает турбину. Расход: 500 м³/с.',['Водохранилище','Водовод','Турбина','Генератор'],'Напор воды, м','Мощность, МВт'],
['💧 СЭС','Су қоймасындағы су төмен құлап, турбинаны айналдырады. Су шығыны: 500 м³/с.',['Су қоймасы','Су құбыры','Турбина','Генератор'],'Су арыны, м','Қуат, МВт'],
['💧 Hydro plant','Water falls from the reservoir and spins a turbine. Flow: 500 m³/s.',['Reservoir','Penstock','Turbine','Generator'],'Water head, m','Power, MW']],
[800,6000,2000,v=>v/30,
['🚗 ДВС','Четырёхтактный двигатель: смесь воздуха и топлива сгорает и толкает поршни. Здесь 4 цилиндра.',['Впуск','Сжатие','Рабочий ход','Выпуск'],'Обороты, об/мин','Вспышек в секунду'],
['🚗 ІЖҚ','Төрт тактілі қозғалтқыш: ауа мен отын қоспасы жанып, поршеньдерді итереді. Мұнда 4 цилиндр.',['Ену','Сығу','Жұмыс жүрісі','Шығару'],'Айналым, айн/мин','Секундтағы тұтану саны'],
['🚗 Combustion engine','Four-stroke engine: the air-fuel mix burns and pushes the pistons. Here: 4 cylinders.',['Intake','Compression','Power','Exhaust'],'Engine speed, rpm','Firings per second']],
[3,12,8,v=>0.5*1.225*11310*v**3*0.45/1e6,
['🌬️ Ветряк','Ветер вращает лопасти (диаметр 120 м). Мощность растёт как куб скорости ветра.',['Лопасти','Редуктор','Генератор','Сеть'],'Скорость ветра, м/с','Мощность, МВт'],
['🌬️ Жел станциясы','Жел қалақтарды айналдырады (диаметрі 120 м). Қуат жел жылдамдығының кубына пропорционал.',['Қалақтар','Редуктор','Генератор','Желі'],'Жел жылдамдығы, м/с','Қуат, МВт'],
['🌬️ Wind turbine','Wind turns the blades (120 m rotor). Power grows with the cube of wind speed.',['Blades','Gearbox','Generator','Grid'],'Wind speed, m/s','Power, MW']],
[30,130,80,v=>6000/(8+0.0012*v*v),
['🔋 Электромобиль','Магнитное поле статора вращает ротор. Пример: батарея 60 кВт·ч, расход приблизительный.',['Батарея','Инвертор','Электродвигатель','Колёса'],'Скорость, км/ч','Запас хода, км'],
['🔋 Электромобиль','Статордың магнит өрісі роторды айналдырады. Мысал: 60 кВт·сағ батарея, шығын шамамен алынған.',['Батарея','Инвертор','Электр қозғалтқыш','Дөңгелектер'],'Жылдамдық, км/сағ','Жүру қоры, км'],
['🔋 Electric car','The stator magnetic field turns the rotor. Example: 60 kWh battery, approximate consumption.',['Battery','Inverter','Electric motor','Wheels'],'Speed, km/h','Range, km']],
[10,400,100,v=>v*0.45,
['🏭 НПЗ','Нефть нагревают и разделяют по температурам кипения, тяжёлые части расщепляют. Доля бензина взята около 45%.',['Нефть','Печь','Колонна','Продукты'],'Переработка, тыс. баррелей/сутки','Бензин, тыс. баррелей/сутки'],
['🏭 Мұнай өңдеу зауыты','Мұнайды қыздырып, қайнау температурасы бойынша бөледі, ауыр бөліктерін ыдыратады. Бензин үлесі шамамен 45%.',['Мұнай','Пеш','Колонна','Өнімдер'],'Өңдеу, мың баррель/тәулік','Бензин, мың баррель/тәулік'],
['🏭 Oil refinery','Crude is heated and split by boiling point, and heavy parts are cracked. Gasoline share assumed about 45%.',['Crude','Furnace','Column','Products'],'Throughput, thousand bbl/day','Gasoline, thousand bbl/day']],
[100,2000,800,v=>v*9.81/(40*0.5),
['🌉 Вантовый мост','Ванты передают вес полотна на пилоны. Упрощённо: 40 вант под углом 30°, нагрузка делится поровну.',['Нагрузка','Ванты','Пилоны','Фундамент'],'Масса полотна и транспорта, т','Натяжение одной ванты, кН'],
['🌉 Вантты көпір','Вантылар төсем салмағын пилондарға береді. Жеңілдетілген: 30° бұрышпен 40 ванты, жүктеме тең бөлінеді.',['Жүктеме','Вантылар','Пилондар','Іргетас'],'Төсем мен көлік массасы, т','Бір вантының керілуі, кН'],
['🌉 Cable-stayed bridge','Cables carry the deck weight to the towers. Simplified: 40 cables at 30°, load shared equally.',['Load','Cables','Towers','Foundation'],'Deck and traffic mass, t','Tension per cable, kN']],
[100,1000,500,v=>v*0.3,
['✈️ Реактивный двигатель','Воздух сжимается, сгорает с топливом и вылетает назад. Принято: поток ускоряется на 300 м/с.',['Компрессор','Камера сгорания','Турбина','Сопло'],'Расход воздуха, кг/с','Тяга, кН'],
['✈️ Реактивті қозғалтқыш','Ауа сығылып, отынмен жанады да, артқа атқылайды. Ағын 300 м/с-қа үдейді деп алынған.',['Компрессор','Жану камерасы','Турбина','Шүмек'],'Ауа шығыны, кг/с','Тарту күші, кН'],
['✈️ Jet engine','Air is compressed, burned with fuel and pushed backwards. Assumed speed gain: 300 m/s.',['Compressor','Combustor','Turbine','Nozzle'],'Air flow, kg/s','Thrust, kN']],
[1,10,5,v=>v*735.75,
['🔁 ГАЭС','Дешёвой энергией воду поднимают вверх, а в часы пик спускают через турбину. Высота 300 м.',['Насос','Верхний бассейн','Турбина','Сеть'],'Объём воды, млн м³','Выработка при спуске, МВт·ч'],
['🔁 ГАЭС','Арзан энергиямен суды жоғары айдап, жүктеме шыңында турбина арқылы төмен жібереді. Биіктігі 300 м.',['Сорғы','Жоғарғы бассейн','Турбина','Желі'],'Су көлемі, млн м³','Өндірілетін энергия, МВт·сағ'],
['🔁 Pumped storage','Cheap power pumps water uphill; at peak hours it flows back through a turbine. Height 300 m.',['Pump','Upper basin','Turbine','Grid'],'Water volume, million m³','Energy returned, MWh']],
[3,30,10,v=>3600/v,
['🤖 Промышленный робот','Датчики сообщают положение, компьютер управляет моторами, передачи двигают манипулятор.',['Датчики','Контроллер','Приводы','Захват'],'Время одной операции, с','Операций в час'],
['🤖 Өнеркәсіптік робот','Датчиктер орнын хабарлайды, компьютер моторларды басқарады, берілістер манипуляторды қозғайды.',['Датчиктер','Контроллер','Жетектер','Қармауыш'],'Бір операция уақыты, с','Сағаттағы операция саны'],
['🤖 Industrial robot','Sensors report position, a computer drives the motors, and gears move the arm.',['Sensors','Controller','Drives','Gripper'],'Time per operation, s','Operations per hour']]
];
const main=document.querySelector('main'),$=id=>document.getElementById(id);
document.head.insertAdjacentHTML('beforeend','<style>main.other #nav,main.other .pg{display:none!important}#sw button{font-size:14px}#obj{display:none;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px}main.other #obj{display:block}.fl{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.fl div{flex:1 1 120px;text-align:center;border:2px solid var(--line);border-radius:10px;padding:14px 6px}.fl div.a{border-color:var(--acc);background:var(--acc);color:#fff}</style>');
main.querySelector('.top').insertAdjacentHTML('afterend','<nav id="sw"></nav><div id="obj"></div>');
let cur=-1,val,step=0,timer;
const li=()=>({ru:0,kk:1,en:2})[document.documentElement.lang]||0;
function draw(){
  const l=li();
  $('sw').innerHTML='';
  [['🛢️ Нефть','🛢️ Мұнай','🛢️ Oil'][l],...O.map(o=>o[4+l][0])].forEach((n,i)=>{
    const b=document.createElement('button');b.textContent=n;b.className=i-1===cur?'on':'';
    b.onclick=()=>{cur=i-1;if(cur>=0)val=O[cur][2];draw();if(cur<0)$('nav').querySelector('.on')?.click()};
    $('sw').appendChild(b)});
  main.querySelector('h1').textContent=['Инженерные объекты','Инженерлік нысандар','Engineering objects'][l];
  main.classList.toggle('other',cur>=0);clearInterval(timer);
  if(cur<0)return;
  const [min,max,,f,...t]=O[cur],[name,desc,st,sl,res]=t[l];
  $('obj').innerHTML=`<h2>${name}</h2><p class="s">${desc}</p><div class="fl">${st.map((s,i)=>`<div>${i+1}. ${s}</div>`).join('')}</div><div class="row"><label for="ov">${sl}</label><output></output><input id="ov" type="range" min="${min}" max="${max}" value="${val}"></div><div class="res"><div><b></b><span>${res}</span></div></div>`;
  const inp=$('ov'),box=$('obj');
  const calc=()=>{val=+inp.value;box.querySelector('output').textContent=val;const r=f(val);box.querySelector('.res b').textContent=r<10?r.toFixed(2):Math.round(r);
    clearInterval(timer);const k=(val-min)/(max-min),fast=cur===9?1-k:k;
    timer=setInterval(()=>{step=(step+1)%4;box.querySelectorAll('.fl div').forEach((d,i)=>d.classList.toggle('a',i===step))},1100-800*fast)};
  inp.oninput=calc;calc();
}
new MutationObserver(draw).observe(document.documentElement,{attributeFilter:['lang']});
draw();
})();
