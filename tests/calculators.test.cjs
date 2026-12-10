const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = {
  window: {}, document: { readyState: 'loading', addEventListener() {} },
  URLSearchParams, console, Math, Date, Number, String, Map, Set, Error, BigInt,
  localStorage: { getItem() { return null; }, setItem() {} }
};
vm.createContext(context);
vm.runInContext(fs.readFileSync('assets/js/app.js', 'utf8'), context);
const catalog = context.window.CalculatorHubCatalog;
const calc = context.window.CalculatorHubCalculate;
const close = (actual, expected, tolerance = 1e-6) =>
  assert.ok(Math.abs(Number(actual) - expected) <= tolerance, String(actual) + ' != ' + expected);

test('catalog structure and unique routes', () => {
  assert.equal(catalog.length, 510);
  assert.equal(new Set(catalog.map(x => x.id)).size, 510);
  assert.equal(new Set(catalog.map(x => x.slug)).size, 510);
  assert.equal(new Set(catalog.map(x => x.category)).size, 51);
  assert.ok(catalog.every(x => x.title && x.slug && x.category));
});
test('basic math and list input validation', () => {
  close(calc(1, {a:2,b:3}).value, 5);
  close(calc(3, {a:25,b:100}).value, 25);
  close(calc(4, {a:1,b:2,c:1,d:4}).value, .75);
  close(calc(8, {aRaw:'1,2,3'}).value, 2);
  assert.throws(() => calc(8, {aRaw:'1,,3'}), /empty items/);
});
test('finance and business formulas', () => {
  close(calc(11, {a:1000,b:5,c:2,d:12}).value, 104.941336);
  close(calc(12, {a:1000,b:5,c:2}).value, 100);
  close(calc(13, {a:12000,b:0,c:12}).value, 1000);
  close(calc(18, {a:1000,b:5,c:10}).value, 613.913254);
  close(calc(29, {a:100,b:10}).value, 10);
  close(calc(25, {a:20,b:100}).value, 20);
});
test('salary and health formulas', () => {
  close(calc(31, {a:20,b:40,c:52}).value, 41600);
  close(calc(32, {a:20,b:40,c:52}).value, 41600);
  close(calc(33, {a:52000,b:40,c:52}).value, 25);
  close(calc(37, {a:52000,b:40,c:52,d:10}).value, 27.5);
  close(calc(41, {a:70,b:175}).value, 70 / 1.75 ** 2);
  close(calc(42, {a:70,b:175,c:30,d:1}).value, 1648.75);
  close(calc(44, {a:90,b:180,c:1}).value, 24);
  close(calc(45, {a:180,b:1}).value, 71.28);
});
test('date and time calculations', () => {
  assert.throws(() => calc(51, {aRaw:'2025-02-30',bRaw:'2025-03-01'}), /valid date/);
  close(calc(52, {aRaw:'2025-01-01',bRaw:'2025-01-11'}).value, 10);
  close(calc(54, {a:1,b:30,c:2,d:15}).value, 3.75);
});
test('unit conversions and cooking density guard', () => {
  close(calc(61, {a:1000,bRaw:'m',cRaw:'km'}).value, 1);
  close(calc(63, {a:0,bRaw:'C',cRaw:'F'}).value, 32);
  close(calc(158, {a:10,bRaw:'L/100km'}).value, 10);
  close(calc(162, {a:1,bRaw:'cup',cRaw:'ml'}).value, 236.588);
  close(calc(169, {a:1,bRaw:'cup',cRaw:'ml'}).value, 240);
  assert.throws(() => calc(169, {a:1,bRaw:'g',cRaw:'ml'}), /density/);
});
test('construction, education, statistics and geometry', () => {
  close(calc(71, {a:5,b:3,c:10,d:2}).value, 3);
  close(calc(72, {a:4,b:5,c:2,d:10}).value, 11);
  close(calc(75, {a:10,b:.5,c:10}).value, 22);
  close(calc(81, {aRaw:'4,3',bRaw:'3,1'}).value, 3.75);
  close(calc(85, {a:80,b:40,c:90,d:60}).value, 86);
  close(calc(87, {a:80,b:50,c:90,d:50}).value, 100);
  close(calc(91, {aRaw:'2,4,6'}).value, 4);
  close(calc(96, {a:1,b:4}).value, .25);
  close(calc(101, {a:1}).value, Math.PI);
  close(calc(102, {a:3,b:4,c:5}).value, 6);
  close(calc(106, {a:6,b:2}).value, 10.392304845);
});
test('physics, electrical and digital calculations', () => {
  close(calc(111, {a:2,b:3}).value, 6);
  close(calc(118, {a:2,b:3}).value, 9);
  close(calc(126, {a:1000,b:2,c:10,d:30}).value, 600);
  close(calc(129, {aRaw:'10,20,30'}).value, 60);
  assert.equal(calc(131, {aRaw:'101',bRaw:'11',cRaw:'+'}).value, '1000');
  assert.equal(calc(131, {aRaw:'101',bRaw:'11',cRaw:'-'}).value, '10');
  assert.equal(calc(131, {aRaw:'101',bRaw:'11',cRaw:'*'}).value, '1111');
  assert.equal(calc(131, {aRaw:'1100',bRaw:'11',cRaw:'/'}).value, '100');
  assert.throws(() => calc(131, {aRaw:'102',bRaw:'1',cRaw:'+'}), /valid non-negative/);
  assert.throws(() => calc(131, {aRaw:'10',bRaw:'0',cRaw:'/'}), /zero/);
  assert.equal(calc(132, {aRaw:'A',bRaw:'1',cRaw:'+'}).value, 'B');
  assert.equal(calc(133, {aRaw:'10',bRaw:'7',cRaw:'+'}).value, '17');
  assert.equal(calc(135, {aRaw:'192.168.1.10',bRaw:'24'}).value, '192.168.1.0 /24');
  assert.equal(calc(136, {aRaw:'192.168.1.10',bRaw:'255.255.255.0'}).value, '192.168.1.0 /24');
  assert.throws(() => calc(136, {aRaw:'192.168.1.10',bRaw:'255.0.255.0'}), /contiguous/);
});
test('marketing, travel, food, agriculture and lifestyle', () => {
  close(calc(141, {a:5,b:100}).value, 5);
  close(calc(151, {a:300,b:10,c:120}).value, 3600);
  close(calc(153, {a:300,b:500,c:100}).value, 600);
  close(calc(156, {a:12000,b:2000,c:0,d:100}).value, 100);
  close(calc(161, {a:2,b:4,c:3}).value, 6);
  close(calc(163, {a:100,b:10,c:20}).value, 12);
  close(calc(166, {a:100,b:2,c:3}).value, 150);
  close(calc(167, {a:2,b:4,c:3}).value, 6);
  close(calc(168, {a:100,b:20,c:5}).value, 200);
  close(calc(172, {a:10,b:100,c:80}).value, 1250);
  close(calc(175, {a:10,b:10,c:80}).value, 125);
  close(calc(180, {a:10,b:5,c:20}).value, 30);
  close(calc(191, {a:1000,b:200,c:4}).value, 300);
  close(calc(194, {a:100,b:10,c:2}).value, 55);
  close(calc(197, {a:1,b:6}).value, 1/6);
  close(calc(200, {a:200,b:1000,c:100}).value, 8);
});
test('polynomial and matrix calculations', () => {
  close(calc(187, {aRaw:'1,2',b:3}).value, 1);
  close(calc(188, {aRaw:'1,0',b:0,c:2,d:10}).value, 2);
  assert.equal(calc(186, {aRaw:'1,2,3,4',bRaw:'5,6,7,8'}).value, '6, 8; 10, 12');
});


test('formula corrections across finance, business, salary and dates', () => {
  close(calc(11, {a:1000,b:5,c:2,d:12}).value, 1000*(Math.pow(1+0.05/12,24)-1));
  close(calc(12, {a:1000,b:5,c:2}).value, 100);
  close(calc(13, {a:12000,b:0,c:12}).value, 1000);
  close(calc(14, {a:12000,b:0,c:12}).value, 1000);
  close(calc(15, {a:100000,b:20000,c:0,d:20}).value, 80000/240);
  close(calc(17, {a:1000,b:100,c:12,d:12}).value, 1000*Math.pow(1.01,12)+100*(Math.pow(1.01,12)-1)/.01);
  close(calc(18, {a:1000,b:5,c:2}).value, 1000/1.05**2);
  close(calc(26, {a:1000,b:10,c:4}).value, 1000/6);
  close(calc(31, {a:20,b:40,c:52}).value, 41600);
  close(calc(32, {a:20,b:40,c:52}).value, 41600);
  close(calc(33, {a:52000,b:40,c:52}).value, 25);
  close(calc(34, {a:20,b:40,c:5,d:1.5}).value, 950);
  close(calc(35, {a:1000,b:10,c:50}).value, 850);
  close(calc(37, {a:52000,b:40,c:52,d:10}).value, 27.5);
  close(calc(38, {a:52000,b:10,c:5}).value, 59800);
  close(calc(39, {a:9,b:17,c:1}).value, 7);
  close(calc(54, {a:1,b:30,c:2,d:15}).value, 3.75);
  close(calc(60, {a:12,b:5,c:2}).value, 9);
});
test('formula corrections across construction, education, science and electrical', () => {
  close(calc(71, {a:5,b:3,c:10,d:2}).value, 3);
  close(calc(72, {a:4,b:5,c:2,d:10}).value, 11);
  close(calc(73, {a:4,b:5,c:2}).value, 40);
  close(calc(74, {a:10,b:50,c:10}).value, 550);
  close(calc(75, {a:10,b:.5,c:10}).value, 22);
  close(calc(76, {a:10,b:1.2,c:10}).value, 13.2);
  close(calc(77, {a:10,b:3,c:2}).value, 28);
  close(calc(79, {a:10,b:2,c:10}).value, 6);
  close(calc(85, {a:80,b:40,c:90,d:60}).value, 86);
  close(calc(87, {a:80,b:50,c:90,d:50}).value, 100);
  close(calc(99, {a:10,b:5,c:2}).value, 2.5);
  close(calc(105, {a:6,b:4,c:2}).value, 10);
  close(calc(113, {a:2,b:8,c:3}).value, 2);
  close(calc(119, {a:2,b:3,c:9.8}).value, 58.8);
  close(calc(121, {a:12,b:2,c:6}).value, 12);
  close(calc(126, {a:1000,b:2,c:.1,d:30}).value, 6);
});
test('formula corrections across travel, food, agriculture and lifestyle', () => {
  close(calc(151, {a:300,b:10,c:120}).value, 3600);
  close(calc(156, {a:12000,b:2000,c:0,d:10}).value, 1000);
  close(calc(157, {a:10000,b:10,c:2}).value, 8100);
  close(calc(161, {a:2,b:4,c:3}).value, 6);
  close(calc(163, {a:100,b:2,c:10}).value, 55);
  close(calc(166, {a:10,b:2,c:3}).value, 15);
  close(calc(167, {a:2,b:4,c:3}).value, 6);
  close(calc(168, {a:100,b:10,c:5}).value, 150);
  close(calc(172, {a:10,b:100,c:80}).value, 1250);
  close(calc(175, {a:10,b:10,c:80}).value, 125);
  close(calc(177, {a:2,b:3,c:4}).value, 24);
  close(calc(180, {a:100,b:2,c:50}).value, 150);
  close(calc(183, {a:1,b:-3,c:2}).value, 2);
  close(calc(188, {aRaw:'1,0',b:0,c:2,d:10}).value, 2);
  close(calc(191, {a:1000,b:200,c:4}).value, 300);
  close(calc(194, {a:100,b:10,c:2}).value, 55);
  close(calc(200, {a:200,b:1000,c:100}).value, 8);
});
test('corrected formulas reject invalid divisors and impossible ranges', () => {
  assert.throws(() => calc(26, {a:100,b:5,c:5}), /exceed variable cost/);
  assert.throws(() => calc(99, {a:10,b:5,c:0}), /Standard deviation/);
  assert.throws(() => calc(172, {a:10,b:100,c:0}), /Germination rate/);
  assert.throws(() => calc(175, {a:10,b:10,c:0}), /Irrigation efficiency/);
});


test('all 500 calculators return usable result objects', () => {
  const raw = {
    8:{aRaw:'1,2,3'},51:{aRaw:'2000-01-01',bRaw:'2026-01-01'},
    52:{aRaw:'2026-01-01',bRaw:'2026-01-11'},53:{aRaw:'2026-01-01',bRaw:'2026-01-11'},
    56:{aRaw:'2026-12-31',bRaw:'2026-01-01'},57:{aRaw:'2024-02-29',bRaw:'2026'},
    58:{aRaw:'2026-01-01',bRaw:'2026-01-10'},
    61:{bRaw:'m',cRaw:'km'},62:{bRaw:'kg',cRaw:'g'},63:{bRaw:'C',cRaw:'F'},
    64:{bRaw:'m2',cRaw:'ft2'},65:{bRaw:'L',cRaw:'ml'},66:{bRaw:'m/s',cRaw:'km/h'},
    67:{bRaw:'Pa',cRaw:'kPa'},68:{bRaw:'J',cRaw:'kJ'},69:{bRaw:'W',cRaw:'kW'},70:{bRaw:'B',cRaw:'KB'},
    81:{aRaw:'4,3',bRaw:'3,1'},91:{aRaw:'1,2,3'},92:{aRaw:'1,2,3'},93:{aRaw:'1,2,2'},
    94:{aRaw:'1,2,3'},95:{aRaw:'1,2,3'},100:{aRaw:'1,2,3'},
    129:{aRaw:'10,20,30'},130:{aRaw:'10,20,30'},
    131:{aRaw:'101',bRaw:'11',cRaw:'+'},132:{aRaw:'A',bRaw:'1',cRaw:'+'},133:{aRaw:'10',bRaw:'7',cRaw:'+'},
    134:{aRaw:'ABC'},135:{aRaw:'192.168.1.10',bRaw:'24'},136:{aRaw:'192.168.1.10',bRaw:'255.255.255.0'},
    139:{bRaw:'MB'},158:{bRaw:'L/100km'},162:{bRaw:'cup',cRaw:'ml'},165:{bRaw:'C',cRaw:'F'},
    169:{bRaw:'g',cRaw:'oz'},186:{aRaw:'1,2,3,4',bRaw:'5,6,7,8'},
    187:{aRaw:'1,2',b:3},188:{aRaw:'1,0',b:0,c:2,d:10},196:{bRaw:'dog'}
  };
  const overrides = {
    10:{a:1,b:10},26:{a:1000,b:10,c:4},31:{a:20,b:40,c:52},32:{a:20,b:40,c:52},33:{a:52000,b:40,c:52},
    34:{a:20,b:40,c:5,d:1.5},35:{a:1000,b:10,c:50},37:{a:52000,b:40,c:52,d:10},
    38:{a:52000,b:10,c:5},39:{a:9,b:17,c:1},41:{a:70,b:175},42:{a:70,b:175,c:30,d:1},
    44:{a:90,b:180,c:1},45:{a:180,b:1},50:{a:2000,b:30,c:40,d:30},
    71:{a:5,b:3,c:10,d:2},72:{a:4,b:5,c:2,d:10},73:{a:4,b:5,c:2},74:{a:10,b:50,c:10},
    75:{a:10,b:.5,c:10},76:{a:10,b:1.2,c:10},77:{a:10,b:3,c:2},79:{a:10,b:2,c:10},
    85:{a:80,b:40,c:90,d:60},87:{a:80,b:50,c:90,d:50},96:{a:1,b:4},97:{a:5,b:2},98:{a:5,b:2},
    99:{a:10,b:5,c:2},102:{a:3,b:4,c:5},105:{a:6,b:4,c:2},106:{a:6,b:2},
    113:{a:2,b:8,c:3},119:{a:2,b:3,c:9.8},121:{a:12,b:2,c:6},126:{a:1000,b:2,c:.1,d:30},
    151:{a:300,b:10,c:120},152:{a:300,b:10},153:{a:300,b:500,c:100},154:{a:60,b:2},
    155:{a:100,b:2},156:{a:12000,b:2000,c:5,d:100},157:{a:10000,b:10,c:2},
    159:{a:100,b:50},160:{a:10,b:20,c:5,d:2},161:{a:2,b:4,c:3},163:{a:100,b:2,c:10},
    166:{a:10,b:2,c:3},167:{a:2,b:4,c:3},168:{a:100,b:10,c:5},172:{a:10,b:100,c:80},
    175:{a:10,b:10,c:80},177:{a:2,b:3,c:4},180:{a:100,b:2,c:50},
    183:{a:1,b:-3,c:2},184:{a:10,b:2},185:{a:2,b:3},187:{aRaw:'1,2',b:3},
    188:{aRaw:'1,0',b:0,c:2,d:10},191:{a:1000,b:200,c:4},194:{a:100,b:10,c:2},
    197:{a:1,b:6},200:{a:200,b:1000,c:100},358:{a:100,b:20,c:10},429:{a:20,b:.5},431:{a:.2,b:1000},494:{a:10000,b:.25},499:{a:100,b:50,c:12},500:{a:10,b:100},261:{a:1,b:1,c:.5},266:{a:1.96,b:.5,c:.05},267:{a:.5,b:.2,c:.1}
  };
  for(let id=1;id<=500;id++){
    const input={a:10,b:2,c:3,d:4,...(raw[id]||{}),...(overrides[id]||{})};
    const out=calc(id,input);
    assert.ok(out&&Object.prototype.hasOwnProperty.call(out,'value'),'Missing result for calculator '+id);
    if(typeof out.value==='number')assert.ok(Number.isFinite(out.value),'Non-finite result for calculator '+id);
    else assert.equal(typeof out.value,'string','Unexpected result type for calculator '+id);
  }
});


const expectedByCategory = [
['Basic mathematics',[
 [1,{a:2,b:3},5],[2,{a:30},.5],[3,{a:25,b:100},25],[4,{a:1,b:2,c:1,d:4},.75],
 [5,{a:12.5},12.5],[6,{a:10,b:2},5],[7,{a:2,b:4,c:6},3],[8,{aRaw:'1,2,3'},2],
 [9,{a:1.2345,b:2},1.23]
]],
['Finance and money',[
 [11,{a:1000,b:5,c:2,d:12},104.941336],[12,{a:1000,b:5,c:2},100],
 [13,{a:12000,b:0,c:12},1000],[14,{a:12000,b:0,c:12},1000],
 [15,{a:100000,b:20000,c:0,d:20},333.333333],[16,{a:100,b:125},25],
 [17,{a:1000,b:100,c:0,d:12},2200],[18,{a:1000,b:5,c:2},907.029478],
 [19,{a:100,b:130},30],[20,{a:100,b:10},90]
]],
['Business',[
 [21,{a:1000,b:700},300],[22,{a:1000,b:400},600],[23,{a:1000,b:250},750],
 [24,{a:100,b:20},120],[25,{a:20,b:100},20],[26,{a:1000,b:10,c:4},166.666667],
 [27,{a:100,b:10},110],[28,{a:100,b:15},115],[29,{a:100,b:10},10],[30,{a:10,b:20},200]
]],
['Salary and employment',[
 [31,{a:20,b:40,c:52},41600],[32,{a:20,b:40,c:52},41600],
 [33,{a:52000,b:40,c:52},25],[34,{a:20,b:40,c:5,d:1.5},950],
 [35,{a:1000,b:10,c:50},850],[36,{a:3000},36000],
 [37,{a:52000,b:40,c:52,d:10},27.5],[38,{a:52000,b:10,c:5},59800],
 [39,{a:9,b:17,c:1},7],[40,{a:100,b:5},500]
]],
['Health and fitness',[
 [41,{a:70,b:175},22.857143],[42,{a:70,b:175,c:30,d:1},1648.75],
 [43,{a:1500,b:1.5},2250],[44,{a:90,b:180,c:1},24],
 [45,{a:180,b:1},71.28],[46,{a:70,b:1.5},2520],
 [47,{a:70,b:1.6},112],[48,{a:70,b:35},2450],
 [49,{a:90,b:180},.5],
 [50,{a:2000,b:30,c:40,d:30},'Protein 150 g; carbs 200 g; fat 66.666667 g']
]],
['Date and time',[
 [51,{aRaw:'2000-01-01',bRaw:'2026-01-01'},26],
 [52,{aRaw:'2026-01-01',bRaw:'2026-01-11'},10],
 [53,{aRaw:'2026-01-11',bRaw:'2026-01-01'},10],
 [54,{a:1,b:30,c:2,d:15},3.75],[55,{a:9,b:17},8],
 [56,{aRaw:'2026-12-31',bRaw:'2026-01-01'},364],
 [57,{aRaw:'2026-01-01',bRaw:'2026'},1],
 [58,{aRaw:'2026-01-05',bRaw:'2026-01-10'},5],
 [59,{a:14},2],[60,{a:12,b:5,c:2},9]
]],
['Unit conversion',[
 [61,{a:1000,bRaw:'m',cRaw:'km'},1],[62,{a:2,bRaw:'kg',cRaw:'g'},2000],
 [63,{a:0,bRaw:'C',cRaw:'F'},32],[64,{a:1,bRaw:'m2',cRaw:'ft2'},10.76391],
 [65,{a:1,bRaw:'L',cRaw:'ml'},1000],[66,{a:10,bRaw:'m/s',cRaw:'km/h'},36],
 [67,{a:1000,bRaw:'Pa',cRaw:'kPa'},1],[68,{a:1000,bRaw:'J',cRaw:'kJ'},1],
 [69,{a:1000,bRaw:'W',cRaw:'kW'},1],[70,{a:1000,bRaw:'B',cRaw:'KB'},1]
]],
['Construction and home',[
 [71,{a:5,b:3,c:10,d:2},3],[72,{a:4,b:5,c:2,d:10},11],
 [73,{a:4,b:5,c:2},40],[74,{a:10,b:50,c:10},550],
 [75,{a:10,b:.5,c:10},22],[76,{a:10,b:1.2,c:10},13.2],
 [77,{a:10,b:3,c:2},28],[78,{a:10,b:5},50],
 [79,{a:10,b:2,c:10},6],[80,{a:10,b:2},6]
]],
['Education',[
 [81,{aRaw:'4,3',bRaw:'3,1'},3.75],[82,{a:12,b:4},3],
 [83,{a:45,b:50},90],[84,{a:45,b:50},90],
 [85,{a:80,b:40,c:90,d:60},86],[86,{a:45,b:50},90],
 [87,{a:80,b:50,c:90,d:50},100],[88,{a:1000,b:10},100],
 [89,{a:2,b:5},10],[90,{a:8,b:10},80]
]],
['Statistics',[
 [91,{aRaw:'1,2,3'},2],[92,{aRaw:'1,2,3'},2],[93,{aRaw:'1,2,2'},'2'],
 [94,{aRaw:'1,2,3'},.816497],[95,{aRaw:'1,2,3'},.666667],
 [96,{a:1,b:4},.25],[97,{a:5,b:2},20],[98,{a:5,b:2},10],
 [99,{a:10,b:5,c:2},2.5],[100,{aRaw:'1,2,3'},2]
]],
['Geometry',[
 [101,{a:2},12.566371],[102,{a:3,b:4,c:5},6],[103,{a:4,b:5},20],
 [104,{a:4},16],[105,{a:6,b:4,c:2},10],[106,{a:6,b:2},10.392305],
 [107,{a:3},113.097336],[108,{a:2,b:3},37.699112],
 [109,{a:2,b:3},12.566371],[110,{a:2,b:3,c:4},24]
]],
['Physics',[
 [111,{a:2,b:3},6],[112,{a:100,b:10},10],[113,{a:2,b:8,c:3},2],
 [114,{a:20,b:3},60],[115,{a:10,b:5},50],[116,{a:100,b:10},10],
 [117,{a:2,b:3},6],[118,{a:2,b:3},9],[119,{a:2,b:3,c:9.8},58.8],
 [120,{a:2,b:4},.5]
]],
['Electrical and electronics',[
 [121,{a:12,b:2,c:6},12],[122,{a:2,b:3},6],[123,{a:12,b:2},6],
 [124,{a:12,b:2},6],[125,{a:12,b:2},24],[126,{a:1000,b:2,c:.1,d:30},6],
 [127,{a:100,b:10},10],[128,{a:12,b:2},6],
 [129,{aRaw:'10,20,30'},60],[130,{aRaw:'10,20,30'},5.454545]
]],
['Computer and digital',[
 [131,{aRaw:'101',bRaw:'11',cRaw:'+'},'1000'],
 [132,{aRaw:'A',bRaw:'1',cRaw:'+'},'B'],
 [133,{aRaw:'10',bRaw:'7',cRaw:'+'},'17'],
 [134,{aRaw:'ABC'},'65 66 67'],
 [135,{aRaw:'192.168.1.10',bRaw:'24'},'192.168.1.0 /24'],
 [136,{aRaw:'192.168.1.10',bRaw:'255.255.255.0'},'192.168.1.0 /24'],
 [137,{a:100,b:10},80],[138,{a:100,b:10},80],
 [139,{a:10,bRaw:'MB'},10000000],[140,{a:1920,b:24},80]
]],
['SEO and digital marketing',[
 [141,{a:5,b:100},5],[142,{a:100,b:10},10],[143,{a:100,b:1000},100],
 [144,{a:100,b:10},10],[145,{a:500,b:100},5],[146,{a:10,b:100},10],
 [147,{a:20,b:200},10],[148,{a:5,b:10000},50],
 [149,{a:10,b:100},10],[150,{a:8,b:10},80]
]],
['Travel and vehicles',[
 [151,{a:300,b:10,c:120},3600],[152,{a:300,b:10},30],
 [153,{a:300,b:500,c:100},600],[154,{a:60,b:2},120],
 [155,{a:100,b:2},50],[156,{a:12000,b:2000,c:0,d:100},100],
 [157,{a:10000,b:10,c:2},8100],[158,{a:10,bRaw:'L/100km'},10],
 [159,{a:100,b:50},2],[160,{a:10,b:20,c:5,d:2},37]
]],
['Food and cooking',[
 [161,{a:2,b:4,c:3},6],[162,{a:1,bRaw:'cup',cRaw:'ml'},236.588],
 [163,{a:100,b:2,c:10},55],[164,{a:200,b:2},400],
 [165,{a:0,bRaw:'C',cRaw:'F'},32],[166,{a:10,b:2,c:3},15],
 [167,{a:2,b:4,c:3},6],[168,{a:100,b:10,c:5},150],
 [169,{a:1,bRaw:'g',cRaw:'oz'},.035274],[170,{a:100,b:10},10]
]],
['Agriculture and gardening',[
 [171,{a:10,b:100},1],[172,{a:10,b:100,c:80},1250],
 [173,{a:10,b:2},5],[174,{a:10,b:2},20],
 [175,{a:10,b:10,c:80},125],[176,{a:2,b:3},6],
 [177,{a:2,b:3,c:4},24],[178,{a:10,b:5},.5],
 [179,{a:10,b:5},50],[180,{a:100,b:2,c:50},150]
]],
['Advanced mathematics',[
 [181,{a:2,b:4,c:3},10],[182,{a:2,b:4},-2],[183,{a:1,b:-3,c:2},2],
 [184,{a:10,b:10},1],[185,{a:2,b:3},8],
 [186,{aRaw:'1,2,3,4',bRaw:'5,6,7,8'},'6, 8; 10, 12'],
 [187,{aRaw:'1,2',b:3},1],[188,{aRaw:'1,0',b:0,c:2,d:10},2],
 [189,{a:30},.5],[190,{a:1234},'1.234000e+3']
]],
['Everyday and lifestyle',[
 [191,{a:1000,b:200,c:4},300],[192,{a:1000,b:200},800],
 [193,{a:100,b:20},80],[194,{a:100,b:10,c:2},55],
 [195,{a:1000,b:400},600],[196,{a:3,bRaw:'dog'},21],
 [197,{a:1,b:6},.166667],[198,{a:10,b:12},120],
 [199,{a:1000,b:200},800],[200,{a:200,b:1000,c:100},8]
]]
];

expectedByCategory.push(
['Chemistry and laboratory',[
 [201,{a:10,b:2},5],[202,{a:10,b:2,c:5},4],[203,{a:1e-7},7],[204,{a:1e-7},7],
 [205,{a:100,b:2},50],[206,{a:10,b:2},5],[207,{a:1,b:300,c:10},2.46171],
 [208,{a:1,b:300,c:1},24.6171],[209,{a:80,b:100},80],[210,{a:100,b:.01,c:1},1]
]],
['Astronomy and space',[
 [211,{a:300000,b:300000},1],[212,{a:660,b:600},.1],[213,{a:7000,b:70},100],
 [214,{a:1/6.67430e-11,b:1},1],[215,{a:1/6.67430e-11,b:1},Math.SQRT2],
 [216,{a:1/6.67430e-11,b:1},2*Math.PI],[217,{a:1,b:100},.572958],
 [218,{a:1000,b:10},100],[219,{a:.5},2],[220,{a:10,b:2},502.654825]
]],
['Mechanical engineering',[
 [221,{a:10,b:2},20],[222,{a:60},6.283185],[223,{a:2,b:3},9],
 [224,{a:100,b:2},50],[225,{a:.1,b:2},.05],[226,{a:100,b:.005},20000],
 [227,{a:100,b:2},50],[228,{a:100,b:20,c:2},1000],
 [229,{a:100,b:20},5],[230,{a:80,b:100},80]
]],
['Renewable energy',[
 [231,{a:1000,b:2,c:20},400],[232,{a:5,b:4},20],[233,{a:1000,b:12},83.333333],
 [234,{a:1000,b:80,c:90,d:100},7.2],[235,{a:1.225,b:10,c:5,d:.4},306.25],
 [236,{a:2},12.566371],[237,{a:20,b:4},5],[238,{a:1000,b:.5},500],
 [239,{a:60,b:7.5},8],[240,{a:60,b:.2},12]
]],
['Real estate',[
 [241,{a:1000,b:200000},6],[242,{a:12000,b:200000},6],[243,{a:6000,b:100000},6],
 [244,{a:200000,b:1000},200],[245,{a:1000,b:1000},1],
 [246,{a:100000,b:121000,c:2},10],[247,{a:200000,b:20},40000],
 [248,{a:160000,b:200000},80],[249,{a:12000,b:10000},1.2],
 [250,{a:200000,b:24000},8.333333]
]],
['Logistics and shipping',[
 [251,{a:100,b:50,c:40,d:5000},40],[252,{a:20,b:10,c:5,d:5000},.2],
 [253,{a:40,b:100},40],[254,{a:10,b:2,c:5},25],[255,{a:100,b:25},4],
 [256,{a:100,b:50,c:40,d:10},2],[257,{a:100,b:20},20],
 [258,{a:100,b:50,c:.5},2.5],[259,{a:50000,b:10000},5],
 [260,{a:10,b:5,c:20},70]
]],
['Advanced statistics',[
 [261,{a:1,b:1,c:.5},.5],[262,{a:10,b:.2,c:20,d:.8},18],
 [263,{a:5,b:10},50],[264,{a:10,b:25},2],[265,{a:1.96,b:10,c:100},1.96],
 [266,{a:1.96,b:.5,c:.05},384.16],[267,{a:.5,b:.2,c:.1},1],
 [268,{a:25,b:100},25],[269,{a:70,b:60,c:5},2],[270,{a:2,b:3},.180447]
]],
['Sports and fitness',[
 [271,{a:30,b:5},6],[272,{a:10,b:2},5],[273,{a:2400},42.367539],
 [274,{a:30,b:60,c:70},151],[275,{a:100,b:5},116.666667],
 [276,{a:8,b:70,c:30},294],[277,{a:120,b:100},120],
 [278,{a:1},1.225831],[279,{a:180,b:75},1.936492],[280,{a:40,b:2},20]
]],
['Manufacturing and quality',[
 [281,{a:90,b:80,c:95},68.4],[282,{a:5,b:100},5],[283,{a:95,b:100},95],
 [284,{a:5,b:100},5],[285,{a:500,b:10},50],[286,{a:600,b:100},6],
 [287,{a:480,b:60},8],[288,{a:800,b:1000},80],[289,{a:90,b:100},90],
 [290,{a:1000,b:50},20]
]],
['Finance and investing',[
 [291,{a:10000,b:12100,c:2},10],[292,{a:2,b:50},4],[293,{a:100000,b:10000},10],
 [294,{a:100,b:5},20],[295,{a:500,b:1000},50],[296,{a:10000,b:2500},4],
 [297,{a:1000,b:5,c:2},1102.5],[298,{a:1102.5,b:5,c:2},1000],
 [299,{a:10,b:3},6.796117],[300,{a:8},9]
]]
);

expectedByCategory.push(['Environment and climate',[[301,{"a":10,"b":2},20],[302,{"a":100,"b":50},2],[303,{"a":100,"b":50},150],[304,{"a":100,"b":10,"c":80},0.8],[305,{"a":100,"b":10,"c":0.5},0.5],[306,{"a":200,"b":10},20],[307,{"a":30,"b":100},30],[308,{"a":25,"b":100},25],[309,{"a":1000,"b":100},10],[310,{"a":2,"b":5},10]]],
['Acoustics and sound',[[311,{"a":340,"b":170},2],[312,{"a":340,"b":2},170],[313,{"a":60,"b":1e-12},0.000001],[314,{"a":0.000001,"b":1e-12},60],[315,{"a":340,"b":2},340],[316,{"a":1000,"b":10,"c":20,"d":340},1093.75],[317,{"a":440,"b":442},2],[318,{"a":0.2,"b":0.00002},80],[319,{"a":100,"b":1,"c":2},25],[320,{"a":100,"b":10},10]]],
['Optics and photography',[[321,{"a":50,"b":25},2],[322,{"a":2,"b":0.01},8.643856],[323,{"a":50,"b":1.5},75],[324,{"a":6000,"b":4000,"c":10},721.110255],[325,{"a":6000,"b":4000},24],[326,{"a":6000,"b":4000},1.5],[327,{"a":6000,"b":300},20],[328,{"a":0.01},100],[329,{"a":36,"b":3},12],[330,{"a":50,"b":2,"c":0.03},41716.666667]]],
['Water and hydrology',[[331,{"a":100,"b":20},5],[332,{"a":5,"b":20},100],[333,{"a":0.01,"b":0.005},2],[334,{"a":10},98066.5],[335,{"a":1000,"b":10},100],[336,{"a":20,"b":3},60],[337,{"a":10,"b":20,"c":80},2451.6625],[338,{"a":50,"b":2},25],[339,{"a":10,"b":5},45.56],[340,{"a":1,"b":1000},1]]],
['Education and study',[[341,{"a":80,"b":40,"c":90,"d":60},86],[342,{"a":45,"b":15},3],[343,{"a":45,"b":50},90],[344,{"a":80,"b":60,"c":85,"d":40},92.5],[345,{"a":45,"b":50},90],[346,{"a":2,"b":5},10],[347,{"a":600,"b":2},300],[348,{"a":450,"b":5},90],[349,{"a":85,"b":78},7],[350,{"a":2,"b":5,"c":4},40]]],
['Project and operations',[[351,{"a":100,"b":5},20],[352,{"a":100,"b":20},5],[353,{"a":6,"b":8},75],[354,{"a":10,"b":12},-2],[355,{"a":1000,"b":900},100],[356,{"a":900,"b":1000},0.9],[357,{"a":900,"b":1000},0.9],[358,{"a":1000,"b":20,"c":10},100],[359,{"a":100,"b":5},20],[360,{"a":95,"b":100},95]]],
['Ecommerce and retail',[[361,{"a":50,"b":1000},5],[362,{"a":5000,"b":100},50],[363,{"a":5000,"b":1000},5],[364,{"a":1000,"b":600},40],[365,{"a":100,"b":20},80],[366,{"a":100,"b":25},125],[367,{"a":100,"b":15},115],[368,{"a":10,"b":7},3],[369,{"a":30,"b":100},30],[370,{"a":5,"b":100},5]]],
['Personal budgeting',[[371,{"a":500,"b":2500},20],[372,{"a":1500,"b":2500},60],[373,{"a":500,"b":2500},20],[374,{"a":6000,"b":2000},3],[375,{"a":900,"b":30},30],[376,{"a":100000,"b":40000},60000],[377,{"a":3000,"b":2500},500],[378,{"a":1200,"b":6},200],[379,{"a":1100,"b":1000},100],[380,{"a":1200,"b":4},300]]],
['Food and nutrition',[[381,{"a":12,"b":4},3],[382,{"a":1800,"b":6},300],[383,{"a":2,"b":5},10],[384,{"a":75,"b":100},75],[385,{"a":20,"b":30,"c":10},290],[386,{"a":100,"b":1000},10],[387,{"a":5,"b":250},2],[388,{"a":212},100],[389,{"a":25,"b":100},25],[390,{"a":750,"b":1000},75]]],
['Electronics and circuits',[[391,{"a":2,"b":10},20],[392,{"a":12,"b":6},2],[393,{"a":12,"b":2},6],[394,{"a":12,"b":2},24],[395,{"a":10,"b":20},30],[396,{"a":10,"b":10},5],[397,{"a":2,"b":10},20],[398,{"a":0.001,"b":12},0.072],[399,{"a":1000,"b":0.001},1],[400,{"a":12,"b":50},600]]]);

expectedByCategory.push(['Civil engineering',[[401,{"a":5,"b":3,"c":0.1},1.5],[402,{"a":20,"b":0.15},3],[403,{"a":1,"b":40},25],[404,{"a":16,"b":10},15.802469],[405,{"a":2,"b":10},20],[406,{"a":2,"b":10},11.309932],[407,{"a":5,"b":3,"c":2},30],[408,{"a":100,"b":0.05,"c":2.4},12],[409,{"a":1000,"b":3000,"c":200000,"d":8000000},5.625],[410,{"a":0.33,"b":18,"c":2},11.88]]],
['Human resources',[[411,{"a":5,"b":100},5],[412,{"a":90,"b":100},90],[413,{"a":10,"b":200},5],[414,{"a":160,"b":40},4],[415,{"a":5,"b":20,"c":1.5},150],[416,{"a":10000,"b":5},2000],[417,{"a":8,"b":10},80],[418,{"a":500000,"b":10},50000],[419,{"a":200000,"b":1000000},20],[420,{"a":100,"b":120},20]]],
['Transportation',[[421,{"a":500,"b":25},20],[422,{"a":25,"b":500},5],[423,{"a":500,"b":20,"c":2},50],[424,{"a":120,"b":60},2],[425,{"a":120,"b":2},60],[426,{"a":60,"b":2},120],[427,{"a":80,"b":100},80],[428,{"a":6,"b":8},75],[429,{"a":20,"b":0.5},40.788649],[430,{"a":40,"b":2.3},92]]],
['Insurance and risk',[[431,{"a":0.2,"b":1000},200],[432,{"a":500,"b":1000},50],[433,{"a":200,"b":1000},20],[434,{"a":50,"b":20},70],[435,{"a":1000,"b":200},800],[436,{"a":1000,"b":20},200],[437,{"a":1000,"b":200,"c":50},750],[438,{"a":20,"b":10},2],[439,{"a":1000,"b":20},50],[440,{"a":100,"b":10000},0.01]]],
['Gardening and landscaping',[[441,{"a":20,"b":0.1},2],[442,{"a":20,"b":0.05},1],[443,{"a":20,"b":5},100],[444,{"a":10,"b":5},50],[445,{"a":100,"b":0.5},400],[446,{"a":100,"b":0.02},2],[447,{"a":100,"b":50},150],[448,{"a":100,"b":10},10],[449,{"a":10,"b":5},30],[450,{"a":20,"b":0.25},80]]],
['Data and infrastructure',[[451,{"a":100,"b":20},40],[452,{"a":100,"b":25},4],[453,{"a":100,"b":10,"c":2},121],[454,{"a":100,"b":0.1},10],[455,{"a":1000,"b":10},99],[456,{"a":100,"b":99},1],[457,{"a":900,"b":100},90],[458,{"a":5,"b":1000},0.5],[459,{"a":1000,"b":10},100],[460,{"a":100,"b":10,"c":50},500]]],
['Digital marketing and SEO',[[461,{"a":50,"b":1000},5],[462,{"a":100,"b":50},2],[463,{"a":100,"b":10000},10],[464,{"a":500,"b":25},20],[465,{"a":5000,"b":1000},5],[466,{"a":100,"b":1000},10],[467,{"a":25,"b":500},5],[468,{"a":400,"b":1000},40],[469,{"a":50,"b":1000},5],[470,{"a":2000,"b":10000},200]]],
['Event planning',[[471,{"a":5000,"b":100},50],[472,{"a":100,"b":2},200],[473,{"a":100,"b":8},13],[474,{"a":80,"b":100},80],[475,{"a":100,"b":20},2000],[476,{"a":100,"b":18},1800],[477,{"a":5000,"b":4000},1000],[478,{"a":1000,"b":5000},20],[479,{"a":100,"b":5},20],[480,{"a":80,"b":100},80]]],
['Materials and manufacturing',[[481,{"a":100,"b":2},50],[482,{"a":100,"b":50},2],[483,{"a":50,"b":2},100],[484,{"a":2,"b":0.01,"c":7800},156],[485,{"a":2,"b":5},62.831853],[486,{"a":0.1,"b":0.08,"c":2},0.005654867],[487,{"a":0.000012,"b":10,"c":50},0.006],[488,{"a":100,"b":80},20],[489,{"a":80,"b":100},80],[490,{"a":10,"b":5},50]]],
['Business planning',[[491,{"a":1000,"b":600},40],[492,{"a":100,"b":60},40],[493,{"a":10,"b":100},10],[494,{"a":10000,"b":0.25},40000],[495,{"a":100,"b":25},125],[496,{"a":100,"b":10},10],[497,{"a":100,"b":120},20],[498,{"a":10000,"b":20},500],[499,{"a":100,"b":50,"c":12},600],[500,{"a":10,"b":100},10]]]);


expectedByCategory.push(['Healthcare operations',[
[501,{a:120,b:6},20],[502,{a:80,b:100},80],[503,{a:10,b:100},10],
[504,{a:75,b:100},75],[505,{a:120,b:10},12],[506,{a:8,b:40},.2],
[507,{a:300,b:30},10],[508,{a:5000,b:100},50],[509,{a:5,b:100},5],[510,{a:6,b:8},75]
]]);

for (const [category,cases] of expectedByCategory) {
  test('expected values: '+category, () => {
    for (const [id,input,expected] of cases) {
      const actual=calc(id,input).value;
      if (typeof expected==='number') close(actual,expected);
      else assert.equal(actual,expected,'calculator '+id);
    }
  });
}
test('random number calculator respects its inclusive bounds', () => {
  for(let i=0;i<20;i++){const n=calc(10,{a:1,b:10}).value;assert.ok(Number.isInteger(n)&&n>=1&&n<=10,String(n));}
});


test('SEO routes and calculator page assets match the GitHub Pages root', () => {
  const page=fs.readFileSync('calculator.html','utf8');
  assert.match(page,/href="assets\/css\/styles\.css"/);
  assert.match(page,/src="assets\/js\/app\.js"/);
  assert.doesNotMatch(page,/\.\.\/assets|\.\.\/calculators\.html|\.\.\/categories\.html/);
  const sitemap=fs.readFileSync('sitemap.xml','utf8');
  assert.equal((sitemap.match(/<loc>/g)||[]).length,518);
  for(const item of catalog)assert.ok(sitemap.includes('calculator.html?calc='+item.slug),'Missing sitemap URL for '+item.id);
  const home=fs.readFileSync('index.html','utf8');
  assert.match(home,/510 Free Online Calculators/);
});

test('edge-case validation', () => {
  close(calc(9, {a:1.2345,b:2}).value, 1.23);
  assert.throws(() => calc(9, {a:1.2345,b:13}), /0 to 12/);
  assert.throws(() => calc(4, {a:1,b:2,c:1,d:0}), /Fraction denominators/);
  assert.throws(() => calc(11, {a:1000,b:5,c:2,d:0}), /Compounds per year/);
  assert.throws(() => calc(99, {a:10,b:5,c:0}), /Standard deviation/);
  assert.throws(() => calc(106, {a:2,b:4}), /at least 3 sides/);
  assert.throws(() => calc(184, {a:10,b:1}), /base cannot equal 1/);
  assert.throws(() => calc(183, {a:0,b:2,c:1}), /Coefficient a/);
  close(calc(196, {a:3,bRaw:'dog'}).value, 21);
  assert.throws(() => calc(500, {a:10,b:2}), /Customers lost/);
  assert.throws(() => calc(429, {a:20,b:0}), /Friction coefficient/);
  assert.throws(() => calc(431, {a:2,b:100}), /Claim probability/);
  assert.throws(() => calc(494, {a:1000,b:2}), /Contribution margin ratio/);
  assert.throws(() => calc(502, {a:101,b:100}), /Occupied beds/);
  assert.throws(() => calc(503, {a:101,b:100}), /Missed appointments/);
  assert.throws(() => calc(504, {a:101,b:100}), /Completed appointments/);
  assert.throws(() => calc(509, {a:101,b:100}), /Readmissions/);
  assert.throws(() => calc(510, {a:9,b:8}), /Operating hours/);
});
