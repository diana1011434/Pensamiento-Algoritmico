/* Retroalimentación Escenario 2 — sección interactiva para la Clase 2
   Ing. Diana Carolina Arias Sosa · Pensamiento Algorítmico */
(function () {
  if (!window.PA || !PA.clases || !PA.clases[2]) return;
  const h = PA.h;

  const TOPICS = { prob: '🧩 Tipos de problema', alg: '⚙️ Algoritmos', dato: '🔢 Tipos de dato', op: '➗ Operadores' };

  const Q = [
    { t: 'prob', q: 'Un pastelero necesita preparar una torta de chocolate. La receta requiere 500 g de harina, 200 g de azúcar, 4 huevos y 200 g de chocolate. ¿Cuánto pesará la torta después de hornearla? <b>¿Qué tipo de problema es?</b>',
      o: ['Específico', 'General'], a: 0,
      c: 'Un problema es <b>específico</b> cuando todos sus datos de entrada son valores fijos (constantes) y se conocen desde el enunciado.',
      p: 'La receta da <b>todas</b> las cantidades: 500 g, 200 g, 4 huevos y 200 g. Ningún dato cambia ni falta, así que el resultado se calcula una sola vez y siempre es el mismo.',
      u: 'Si el problema es específico, no necesitas pedir datos al usuario (no hay <code>Leer</code>): basta con asignar los valores y calcular.',
      l: 'Subraya los datos del enunciado y pregúntate: <i>¿todos tienen un valor fijo?</i> Si la respuesta es sí, el problema es específico.' },
    { t: 'alg', q: '¿Cuáles son las partes que constituyen un algoritmo?',
      o: ['Entradas, datos y salidas', 'Entradas, salidas e información', 'Entradas, instrucciones y salidas', 'Qué conozco, entradas y salidas'], a: 2,
      c: 'Todo algoritmo tiene <b>entradas</b> (lo que recibe), <b>instrucciones o proceso</b> (los pasos que transforman) y <b>salidas</b> (el resultado que entrega).',
      p: '"Datos" e "información" no son partes del algoritmo: son lo que <i>entra</i> y lo que <i>sale</i>. Lo que convierte una cosa en la otra son las <b>instrucciones</b>, y sin ellas no hay algoritmo.',
      u: 'Antes de escribir pseudocódigo, responde tres preguntas: ¿qué necesito saber?, ¿qué debo hacer? y ¿qué debo mostrar? Esa plantilla organiza cualquier solución.',
      l: 'Piensa en una receta: ingredientes (entradas) → pasos (instrucciones) → plato (salida). Busca la opción que tenga las tres partes.' },
    { t: 'prob', q: '¿Cómo se denomina a los problemas en los que todos los datos de entrada son constantes?',
      o: ['ordenados', 'finitos', 'generales', 'específicos'], a: 3,
      c: '<b>Específico</b> = todos los datos son constantes. <b>General</b> = al menos un dato es variable o desconocido y cambia de un caso a otro.',
      p: '"Ordenados" y "finitos" no son una clasificación de problemas. "Generales" es justo lo contrario: problemas con datos que varían.',
      u: 'Esta definición es la regla que vas a aplicar en las preguntas 1, 4 y 5. Apréndetela y esas preguntas salen solas.',
      l: 'Asocia "constante" con "fijo", y "fijo" con "específico": un solo caso concreto.' },
    { t: 'prob', q: 'Un padre quiere repartir su herencia entre sus tres hijos. La herencia vale en total $30.000 y quiere dividirla en partes iguales. ¿Cuánto dinero recibirá cada hijo? <b>¿Qué tipo de problema es?</b>',
      o: ['Específico', 'General'], a: 0, warn: true,
      c: 'Se aplica la misma regla: si todos los datos son constantes y conocidos, el problema es <b>específico</b>.',
      p: 'El enunciado da el valor total ($30.000) y el número de hijos (3). Ambos son fijos, así que la respuesta es siempre la misma: $30.000 / 3 = <b>$10.000</b>. <b>Error frecuente:</b> responder "general" porque "dividir" suena a fórmula. Lo que define el tipo de problema <b>no es la operación</b>, sino si los <b>datos</b> cambian.',
      u: 'Si fuera general, el enunciado diría "una herencia de <i>cualquier</i> valor entre <i>n</i> hijos", y tendrías que pedir ambos datos con <code>Leer</code>.',
      l: 'Ignora la operación y mira solo los datos: $30.000 es fijo y 3 hijos es fijo. Todos son fijos, así que es específico.' },
    { t: 'prob', q: 'Una persona corre en una pista de atletismo y recorre una distancia desconocida en un tiempo determinado. Si su velocidad promedio es de 8 m/s, ¿cuál es la distancia recorrida? <b>¿Qué tipo de problema es?</b>',
      o: ['Específico', 'General'], a: 1,
      c: 'Un problema es <b>general</b> cuando por lo menos uno de sus datos no es fijo y puede tomar distintos valores.',
      p: 'Solo se conoce la velocidad (8 m/s). El tiempo es "un tiempo determinado" sin valor. Como distancia = velocidad × tiempo depende de un dato que cambia, el resultado cambia en cada caso. Compárala con la pregunta 4: allá todos los datos tenían valor; aquí falta uno.',
      u: 'Los problemas generales son los que más se programan, porque una sola solución sirve para muchos casos: <code>Leer tiempo</code> y luego <code>distancia &lt;- 8 * tiempo</code>.',
      l: 'Busca un dato sin número. Si hay al menos uno, el problema es general.' },
    { t: 'dato', q: '¿Cuál de los siguientes <b>no</b> se considera un tipo de dato numérico?',
      o: ['lógico', 'entero', 'real', 'natural'], a: 0,
      c: 'Los tipos <b>numéricos</b> guardan cantidades: natural, entero y real. El tipo <b>lógico</b> solo guarda dos valores: verdadero o falso.',
      p: 'Con un dato lógico no se suma ni se mide; solo se responde sí o no a una condición. Natural, entero y real son números.',
      u: 'Elegir bien el tipo de dato evita errores: la edad es un entero, el promedio es un real y "¿está matriculado?" es un lógico.',
      l: 'Pregúntate: <i>¿puedo sumarle 1?</i> Si no, no es numérico.' },
    { t: 'op', q: '¿Cómo se les conoce a los operadores que toman y retornan datos de tipo numérico?',
      o: ['Ternarios', 'Relacionales', 'Lógicos', 'Aritméticos'], a: 3,
      c: 'Los operadores <b>aritméticos</b> (+, −, *, /, DIV, MOD) reciben números y devuelven un número.',
      p: 'Los <b>relacionales</b> (&lt;, &gt;, =, ≠) reciben números pero devuelven un valor lógico. Los <b>lógicos</b> (∧, ∨, ¬) reciben y devuelven valores lógicos. "Ternario" describe cuántos operandos tiene un operador, no qué tipo de dato devuelve.',
      u: 'Saber qué devuelve cada operador te permite armar expresiones válidas: en <code>(n1 + n2) / 2 ≥ 3</code> los aritméticos dan un número y luego el relacional da Verdadero o Falso.',
      l: 'Fíjate en la frase "toman y retornan números": número que entra y número que sale es aritmético.' },
    { t: 'dato', q: '¿Cómo son conocidos también los datos de tipo lógico?',
      o: ['Especiales', 'Booleanos', 'Alfabéticos', 'Numéricos'], a: 1,
      c: 'Los datos lógicos también se llaman <b>booleanos</b>, en honor a George Boole, el matemático que creó el álgebra de la lógica.',
      p: 'Solo pueden valer verdadero o falso, que son la base del álgebra de Boole. No son especiales, alfabéticos ni numéricos.',
      u: 'Vas a ver este nombre siempre: <code>bool</code> en Python (<code>True</code>/<code>False</code>) y <code>Logico</code> en PSeInt. Las decisiones (<code>Si</code>) y los ciclos (<code>Mientras</code>) funcionan con booleanos.',
      l: 'Lógico = Verdadero/Falso = Boole = booleano.' },
    { t: 'dato', match: true, q: 'Escoja el tipo de dato adecuado para cada situación:',
      items: [
        { s: 'Número de habitaciones de una casa', a: 'Numérico', why: 'Es una cantidad que se cuenta y no tiene decimales: no existen 2,5 habitaciones.' },
        { s: 'Si un usuario aceptó los términos y condiciones', a: 'Lógico', why: 'Solo hay dos respuestas posibles: aceptó (verdadero) o no aceptó (falso).' },
        { s: 'Título académico de una persona', a: 'Caracter', why: 'Es texto, como "Ingeniera de Sistemas", y no se opera matemáticamente.' }],
      opts: ['Numérico', 'Lógico', 'Caracter'],
      c: 'El tipo de dato se elige según <b>qué información guarda</b> la variable y <b>qué operaciones</b> vas a hacer con ella.',
      p: 'Cantidades contables → numérico. Respuestas de sí o no → lógico. Palabras o nombres → carácter (cadena de texto).',
      u: 'El tipo define qué puedes hacer con la variable: sumar números, comparar booleanos o unir textos. Si te equivocas de tipo, aparecen errores, como intentar sumar un texto.',
      l: 'Para cada dato pregúntate: <i>¿se cuenta?</i> (numérico), <i>¿es sí o no?</i> (lógico) o <i>¿son letras?</i> (carácter).' },
    { t: 'op', q: '¿Qué tipo de operador es la multiplicación?',
      o: ['Lógico y unario', 'Relacional y binario', 'Relacional y unario', 'Aritmético y binario'], a: 3,
      c: 'Los operadores se clasifican de dos formas: por el <b>tipo de dato</b> (aritmético, relacional o lógico) y por la <b>cantidad de operandos</b> (unario 1, binario 2, ternario 3).',
      p: 'La multiplicación opera dos números (<code>a * b</code>), por eso es <b>binaria</b>, y devuelve un número, por eso es <b>aritmética</b>. Un ejemplo de unario es el signo negativo (<code>-a</code>) o el ¬.',
      u: 'Esta doble clasificación te ayuda a leer expresiones sin errores y a entender la jerarquía cuando se combinan varios operadores.',
      l: 'Cuenta los operandos a cada lado del símbolo (2 = binario) y mira qué devuelve (un número = aritmético).' }
  ];

  const GAME = [
    { s: 'Calcular el área de un salón de 6 m por 8 m.', a: 'E', w: 'Las dos medidas son fijas: el resultado siempre es 48 m².' },
    { s: 'Calcular el área de cualquier salón rectangular conociendo su largo y su ancho.', a: 'G', w: 'El largo y el ancho cambian de un salón a otro.' },
    { s: 'Repartir 24 dulces entre 4 niños en partes iguales.', a: 'E', w: 'Los dos datos son fijos: siempre son 6 dulces por niño.' },
    { s: 'Calcular el promedio de las notas que ingrese un estudiante.', a: 'G', w: 'Las notas cambian con cada estudiante.' },
    { s: 'Convertir 90 minutos a horas.', a: 'E', w: 'El dato es fijo: siempre son 1,5 horas.' },
    { s: 'Saber cuánto paga un cliente por k kilos de arroz a $4.200 el kilo.', a: 'G', w: 'El precio es fijo, pero los kilos (k) cambian. Basta un dato variable para que el problema sea general.' },
    { s: 'Calcular el IVA (19 %) de un producto de $50.000.', a: 'E', w: 'El precio y el porcentaje son fijos: siempre da $9.500.' },
    { s: 'Calcular la edad de una persona a partir de su año de nacimiento.', a: 'G', w: 'El año de nacimiento cambia de persona a persona.' }
  ];

  function feedback(item) {
    const box = (ico, title, html, cls) => h('div', { class: 'concept', style: { '--c': `var(--${cls})` }, html: `<b>${ico} ${title}</b><br>${html}` });
    return h('div', { class: 'grid2 fade-in', style: { marginTop: '12px' } },
      box('📘', 'Concepto', item.c, 'cyan'),
      box('🤔', 'Por qué', item.p, 'amber'),
      box('🎯', 'Para qué', item.u, 'green'),
      box('🧠', 'Lógica para resolverla', item.l, 'violet'));
  }

  function card(item, i, onAnswer) {
    const fb = h('div', { class: 'fb' });
    const wrap = h('div', {});
    let shown = false;
    const reveal = () => { if (shown) return; shown = true; wrap.append(feedback(item)); showBtn.remove(); onAnswer(); };
    const showBtn = h('button', { class: 'btn ghost sm', onclick: reveal }, '👀 Ver la explicación sin responder');
    let body;
    if (item.match) {
      let left = item.items.length, good = 0;
      body = h('div', { class: 'opts' }, ...item.items.map(it => {
        const res = h('div', { class: 'fb' });
        let done = false;
        const btns = item.opts.map(op => h('button', { class: 'btn sm', onclick: e => {
          if (done) return; done = true; left--;
          const ok = op === it.a; if (ok) good++;
          e.currentTarget.classList.add(ok ? 'ok' : 'bad');
          if (!ok) btns.find(b => b.textContent === it.a).classList.add('ok');
          res.innerHTML = (ok ? '<span class="T">¡Correcto!</span> ' : `<span class="F">Es ${it.a}.</span> `) + it.why;
          if (!left) { fb.innerHTML = `Acertaste <b>${good} de ${item.items.length}</b>.`; reveal(); }
        } }, op));
        return h('div', { class: 'card', style: { padding: '12px 14px', margin: 0 } }, h('div', { style: { marginBottom: '8px' } }, it.s), h('div', { class: 'row' }, ...btns), res);
      }));
    } else {
      let done = false;
      const opts = h('div', { class: 'opts' });
      item.o.forEach((o, k) => {
        const b = h('button', { class: 'opt', onclick: () => {
          if (done) return; done = true;
          const ok = k === item.a;
          b.classList.add(ok ? 'right' : 'wrong');
          if (!ok) opts.children[item.a].classList.add('right');
          fb.innerHTML = ok ? '<span class="T">¡Correcto!</span> Lee abajo por qué, para que no se te olvide.' : `<span class="F">No exactamente.</span> La respuesta es <b>${item.o[item.a]}</b>. Mira la explicación.`;
          reveal();
        } }, String.fromCharCode(65 + k) + ') ', h('span', { html: o }));
        opts.append(b);
      });
      body = opts;
    }
    return h('div', { class: 'card quiz', 'data-topic': item.t, style: { marginBottom: '14px' } },
      h('div', { class: 'row', style: { alignItems: 'center' } },
        h('span', { class: 'tag' }, 'P' + (i + 1)),
        h('span', { class: 'pill' }, TOPICS[item.t]),
        item.warn ? h('span', { class: 'pill bad' }, '⚠ error frecuente') : null),
      h('div', { style: { margin: '10px 0 4px' }, html: item.q }),
      body, fb, showBtn, wrap);
  }

  function game() {
    let i = 0, pts = 0, done = false;
    const sc = h('span', { class: 'score' }, '0 / ' + GAME.length);
    const txt = h('div', { class: 'concept', style: { '--c': 'var(--cyan)', fontSize: '1.05rem', margin: '10px 0' } });
    const fb = h('div', { class: 'fb', style: { minHeight: '1.4em' } });
    const next = h('button', { class: 'btn primary', style: { display: 'none' }, onclick: () => { if (i < GAME.length - 1) { i++; load(); } else { i = 0; pts = 0; sc.textContent = '0 / ' + GAME.length; load(); } } }, 'Siguiente →');
    const pick = a => {
      if (done) return; done = true;
      const g = GAME[i], ok = a === g.a; if (ok) pts++;
      sc.textContent = pts + ' / ' + GAME.length;
      fb.innerHTML = (ok ? '<span class="T">¡Bien!</span> ' : `<span class="F">Es ${g.a === 'E' ? 'específico' : 'general'}.</span> `) + g.w;
      next.style.display = '';
      next.textContent = i < GAME.length - 1 ? 'Siguiente →' : `Terminaste: ${pts}/${GAME.length} · Jugar de nuevo`;
    };
    const load = () => { done = false; txt.textContent = `${i + 1}. ${GAME[i].s}`; fb.innerHTML = ''; next.style.display = 'none'; };
    load();
    return PA.card(
      h('div', { class: 'row' }, h('h3', { style: { margin: 0 } }, '🎮 ¿Específico o general? Problemas nuevos'), h('span', { style: { marginLeft: 'auto' } }, 'Puntaje: ', sc)),
      h('p', { class: 'muted' }, 'Aplica la regla de las preguntas 1, 3, 4 y 5 a situaciones que no estaban en el quiz.'),
      txt, h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => pick('E') }, '📌 Específico'), h('button', { class: 'btn', onclick: () => pick('G') }, '🔄 General')), fb, next);
  }

  function build() {
    let seen = 0;
    const bar = h('i'), lbl = h('span', { class: 'muted' }, `0 de ${Q.length} preguntas revisadas`);
    const tick = () => { seen++; lbl.textContent = `${seen} de ${Q.length} preguntas revisadas`; bar.style.width = (seen / Q.length * 100) + '%'; };
    const list = h('div', {});
    Q.forEach((it, i) => list.append(card(it, i, tick)));
    const chips = h('div', { class: 'row', style: { margin: '10px 0 16px' } });
    const filter = t => {
      PA.$$('[data-topic]', list).forEach(c => { c.style.display = !t || c.dataset.topic === t ? '' : 'none'; });
      PA.$$('button', chips).forEach(b => b.classList.toggle('primary', b.dataset.t === (t || '')));
    };
    [['', '📚 Todas'], ...Object.entries(TOPICS)].forEach(([k, v]) => chips.append(h('button', { class: 'btn sm', 'data-t': k, onclick: () => filter(k) }, v)));
    filter('');
    return PA.section('c2-retro', '📝', 'Retroalimentación Escenario 2',
      PA.callout('tip', '🧭', '<b>Cómo usar esta sección:</b> intenta responder cada pregunta <b>antes</b> de ver la explicación. Al responder se abre el <b>concepto</b>, el <b>por qué</b>, el <b>para qué</b> y la <b>lógica</b> para resolverla. Puedes filtrar por tema.'),
      h('div', { class: 'progress-wrap' }, lbl, h('div', { class: 'bar' }, bar)),
      chips, list, game(),
      PA.callout('fun', '💡', '<b>Idea clave del escenario:</b> para clasificar un problema, mira los <b>datos</b>: si todos son fijos, es <b>específico</b>; si alguno cambia, es <b>general</b>. Para elegir un tipo de dato o un operador, pregúntate <b>qué guarda</b> y <b>qué devuelve</b>.'));
  }

  const c2 = PA.clases[2], orig = c2.render;
  c2.render = function (el, ctx) {
    orig.call(this, el, ctx);
    try {
      const sec = build(), reto = el.querySelector('#c2-reto');
      reto ? el.insertBefore(sec, reto) : el.append(sec);
    } catch (e) { console.error('Escenario 2:', e); }
  };
  if (location.hash === '#clase-2') window.dispatchEvent(new HashChangeEvent('hashchange'));
})();
