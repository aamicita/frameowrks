const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const codigo = readFileSync(path.join(__dirname,'aplicacion.js'),'utf8');
function iniciar(fetch) {
    const elementos = {};
    for (const id of ['boton-consultar','mensaje','resultado','temperatura','viento','hora']) {
        const clases = new Set(id === 'resultado' ? ['oculto'] : []);
        elementos[id] = { textContent:'', className:'', disabled:false,
            classList:{add:x=>clases.add(x),remove:x=>clases.delete(x),contains:x=>clases.has(x)},
            addEventListener:(evento,funcion)=>{assert.equal(evento,'click'); elementos[id].click=funcion;} };
    }
    vm.runInNewContext(codigo,{document:{getElementById:id=>elementos[id]},fetch,console:{log(){}}});
    return elementos;
}
test('Carga, solicitud GET y visualización de JSON',async()=>{
    let resolver;
    const e = iniciar(url=>{assert.equal(new URL(url).searchParams.get('latitude'),'-0.9677'); assert.equal(new URL(url).searchParams.get('longitude'),'-80.7089'); return new Promise(r=>resolver=r);});
    const pendiente=e['boton-consultar'].click();
    assert.equal(e.mensaje.textContent,'Cargando...');
    assert.equal(e['boton-consultar'].disabled,true);
    resolver({ok:true,json:async()=>({current:{temperature_2m:26.4,wind_speed_10m:12.3,time:'2026-12-06T14:15'},current_units:{temperature_2m:'°C',wind_speed_10m:'km/h'}})});
    await pendiente;
    assert.equal(e.temperatura.textContent,'26.4 °C');
    assert.equal(e.viento.textContent,'12.3 km/h');
    assert.equal(e.hora.textContent,'2026-12-06 14:15');
    assert.equal(e.resultado.classList.contains('oculto'),false);
    assert.equal(e['boton-consultar'].disabled,false);
});
test('Error HTTP y botón habilitado',async()=>{
    const e=iniciar(async()=>({ok:false,status:503}));
    await e['boton-consultar'].click();
    assert.match(e.mensaje.textContent,/503/);
    assert.equal(e.resultado.classList.contains('oculto'),true);
    assert.equal(e['boton-consultar'].disabled,false);
});
test('Error de conexión',async()=>{
    const e=iniciar(async()=>{throw new Error('Failed to fetch');});
    await e['boton-consultar'].click();
    assert.match(e.mensaje.textContent,/Failed to fetch/);
    assert.equal(e.mensaje.className,'error');
    assert.equal(e['boton-consultar'].disabled,false);
});
