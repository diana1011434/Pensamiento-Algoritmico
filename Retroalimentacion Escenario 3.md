# Retroalimentación Escenario 3

**Pensamiento Algorítmico · Expresiones, operadores y tipos de dato**
Ing. Diana Carolina Arias Sosa

Preguntas de práctica **parecidas** a las de la actividad, no iguales. Para cada una encuentras la respuesta, el **concepto**, **por qué** es así, **para qué** te sirve y el **paso a paso**.

**Escalera de prioridad** (arriba se resuelve primero):

| Nivel | Operadores | Regla |
|---|---|---|
| 1 | `( )` | De adentro hacia afuera |
| 2 | `-x` | Signo negativo |
| 3 | `*` `/` `div` `mod` | De izquierda a derecha |
| 4 | `+` `-` | De izquierda a derecha |
| 5 | `<` `>` `≤` `≥` `=` `≠` | Comparan y dan Verdadero o Falso |
| 6 | `¬` | Negación |
| 7 | `˄` | Y: deben cumplirse las dos |
| 8 | `˅` | O: basta con una |

---

## Teoría: cómo se relacionan los conceptos

Todo el escenario es **una sola cadena**. Cada concepto depende del anterior:

**Problema → datos → tipo de dato → operadores → expresión → resultado → decisión**

1. Un **problema** te da **datos**. Algunos son fijos (**constantes**) y otros cambian (**variables**). Eso define si el problema es **específico** o **general**.
2. Cada dato pertenece a un **conjunto** (natural, entero, real) y se guarda con un **tipo de dato** (entero, real, lógico, carácter).
3. Los datos se combinan con **operadores**. Cada operador recibe un tipo de dato y devuelve otro.
4. Datos y operadores forman una **expresión**, que se resuelve siguiendo la **jerarquía**.
5. La expresión produce un **resultado** con su propio tipo. Si es **lógico** (Verdadero o Falso), sirve para tomar **decisiones** (`Si … Entonces`) y para repetir (`Mientras`).

### 1. Datos: constantes, variables y conjuntos

- **Concepto:** una **constante** no cambia durante la ejecución (π, IVA del 19 %). Una **variable** sí puede cambiar (la edad leída, un contador). Los **naturales** son 1, 2, 3, …; los **enteros** agregan el 0 y los negativos; los **reales** tienen decimales.
- **Relación:** el conjunto de un dato decide su **tipo**, y el tipo decide **qué operadores** puedes usar con él. Por ejemplo, `mod` solo funciona con enteros.
- **Por qué:** el computador guarda y opera distinto un entero, un real y un lógico. Necesita saber de qué tipo es cada dato.
- **Para qué:** para declarar bien las variables (`Definir edad Como Entero`) y para aceptar solo valores válidos.
- **Lógica:** pregúntate *"¿este dato puede cambiar?"* (variable o constante) y *"¿puede tener decimales o ser negativo?"* (conjunto y tipo).

### 2. Operadores: qué reciben y qué devuelven

| Familia | Operadores | Reciben | Devuelven |
|---|---|---|---|
| Aritméticos | `+ - * / div mod` | Números | Número |
| Relacionales | `< > ≤ ≥ = ≠` | Números | Lógico |
| Lógicos | `¬ ˄ ˅` | Lógicos | Lógico |

- **Concepto:** un operador transforma datos en un nuevo dato. Según **cuántos operandos** usa, es **unario** (`¬`, `-x`) o **binario** (`*`, `˄`, `>`).
- **Relación:** las tres familias se encadenan. Los **aritméticos** producen números, los **relacionales** convierten esos números en Verdadero o Falso, y los **lógicos** combinan esos valores lógicos. Por eso en `¬(3 + 4 * 2 > 30 / 6)` actúan primero los aritméticos, después el relacional y al final la negación.
- **Por qué:** cada familia espera un tipo de dato. Si no le das el tipo que espera, la expresión no se puede calcular. Por ejemplo, `3 + Falso` es un error.
- **Para qué:** para escribir condiciones reales, como `nota ≥ 3 ˄ asistencia ≥ 80`.
- **Lógica:** para saber qué tipo sale de una expresión, mira el **último operador** que se resuelve.

### 3. div y mod: repartir y ver qué sobra

- **Concepto:** `a div b` es el cociente entero (cuántos grupos completos caben) y `a mod b` es el residuo (lo que sobra). Siempre se cumple `a = b × (a div b) + (a mod b)`. Ejemplo: 23 = 5 × 4 + 3.
- **Relación:** con b = 10 trabajas con los **dígitos**: `N mod 10` es el último dígito y `N div 10` quita el último dígito. Con `N mod k = 0` sabes si N es **múltiplo** de k, y eso se vuelve una condición lógica.
- **Por qué:** `/` da un real (`47 / 10 = 4.7`), pero muchas veces necesitas solo la parte entera o solo el residuo.
- **Para qué:** pares e impares, múltiplos, años bisiestos, separar las cifras de un número, convertir minutos a horas (`min div 60` horas y `min mod 60` minutos).
- **Lógica:** "¿cuántos caben?" se resuelve con `div`. "¿Cuánto sobra?" o "¿es múltiplo?" se resuelven con `mod`.

### 4. Jerarquía: el orden en que se resuelve

- **Concepto:** cada operador tiene un nivel de prioridad (la escalera de arriba). Si dos operadores están en el mismo nivel, se resuelven de izquierda a derecha.
- **Relación:** la jerarquía decide el **valor** del resultado, pero no su **tipo**. El tipo lo deciden los datos y los operadores.
- **Por qué:** sin una regla fija, `53 div 8 * 5 + 11 * 2` podría dar 52, 82 o 23 según quién la resuelva. La jerarquía garantiza un único resultado.
- **Para qué:** para que lo que calculas en papel coincida con lo que calcula el computador. Si quieres otro orden, usa paréntesis.
- **Lógica:** resuelve **una operación por paso** y reescribe la expresión completa cada vez.

### 5. Lógica: ¬, ˄, ˅ y expresiones bien formadas

| A | B | ¬A | A ˄ B | A ˅ B |
|---|---|---|---|---|
| V | V | F | V | V |
| V | F | F | F | V |
| F | V | V | F | V |
| F | F | V | F | F |

- **Concepto:** `¬` invierte el valor. `˄` es verdadero solo si **las dos** partes lo son. `˅` es falso solo si **las dos** partes son falsas.
- **Relación:** las comparaciones producen los valores Verdadero o Falso que los conectores combinan. Las **leyes de De Morgan** relacionan los tres: `¬(A ˄ B) ≡ ¬A ˅ ¬B` y `¬(A ˅ B) ≡ ¬A ˄ ¬B`.
- **Por qué:** una expresión solo se puede evaluar si está **bien formada**: cada operador binario tiene dos operandos, `¬` tiene uno a su derecha y entre dos valores hay un operador.
- **Para qué:** toda decisión (`Si`) y todo ciclo (`Mientras`) depende de una expresión lógica.
- **Lógica:** primero revisa la **forma** y después calcula. Si la forma falla, la respuesta es "no se puede evaluar".

### 6. De la frase a la expresión

- **Concepto:** traducir es convertir una afirmación en una expresión que el computador pueda evaluar.
- **Relación:** aquí se juntan todos los conceptos anteriores. Usas el conjunto del dato, los relacionales para los límites, `mod` para los múltiplos y los conectores para unir condiciones.
- **Por qué:** el computador no entiende "de dos cifras" ni "múltiplo de 5". Solo entiende comparaciones y operaciones.
- **Para qué:** para validar datos y escribir las condiciones de tus algoritmos.
- **Lógica (método):**
  1. Identifica la variable y su conjunto.
  2. Parte la frase en condiciones simples.
  3. Usa los conectores: "y" se escribe `˄`, "o" se escribe `˅`, "no" o "ni" se escriben `¬`.
  4. Escribe cada condición.
  5. **Prueba los bordes**: los valores justo dentro y justo fuera del rango.

---

## Pregunta 1 · Negar una comparación

¿Cuál de las siguientes expresiones representa que **X no es un número positivo**?

- a. `X > 0`
- b. `¬(X > 0)`
- c. `X mod 2 = 0`
- d. `X < 0`

**Respuesta correcta:** b. `¬(X > 0)`

- **Lógica:** escribe la condición afirmativa ("X es positivo": `X > 0`) y luego niégala completa con `¬( )`.
- **Concepto:** `¬` invierte el valor de verdad de una condición. Si `X > 0` dice "X es positivo", `¬(X > 0)` dice "X no es positivo".
- **Por qué:** "no positivo" incluye al **0**, así que `¬(X > 0)` es lo mismo que `X ≤ 0`. La opción d (`X < 0`) deja por fuera el 0. La opción c habla de números pares, no de signo.
- **Para qué:** negar bien una condición te sirve para escribir decisiones del tipo `Si ¬(edad ≥ 18) Entonces …`. Truco: la negación de `>` es `≤`, y la de `<` es `≥`.

---

## Pregunta 2 · Evaluar expresiones lógicas

Evalúe cada expresión. Las opciones son **Verdadero**, **Falso** o **no se puede evaluar** (expresión mal formada).

| # | Expresión | Respuesta |
|---|---|---|
| a | `¬(3 + 4 * 2 > 30 / 6) ˅ Verdadero ˄ ¬Verdadero` | **Falso** |
| b | `¬(2 + 1 * 3 > 30 / 6) ˅ Falso ˄ ¬Falso` | **Verdadero** |
| c | `¬(6 + 2 * 3 > 24 / 6) ˅ ˄ ¬Falso` | **Mal formada** |
| d | `¬(1 + 2 * 3 > 24 / 6) ˅ Verdadero ¬Falso` | **Mal formada** |
| e | `¬(4 + 5 * 2 > 36 / 9) ˅ Falso ˄ ¬` | **Mal formada** |

**Lógica:** primero revisa la forma (¿cada operador tiene sus operandos?) y después calcula en este orden: paréntesis, `¬`, `˄` y por último `˅`.

**Paso a paso de (a):**

1. Dentro del paréntesis: `4 * 2 = 8`, luego `3 + 8 = 11`, luego `30 / 6 = 5.0`.
2. `11 > 5.0` → Verdadero, y `¬Verdadero` → **Falso**.
3. `¬Verdadero` → Falso.
4. `˄` antes que `˅`: `Verdadero ˄ Falso` → Falso.
5. `Falso ˅ Falso` → **Falso**.

**Paso a paso de (b):** `1 * 3 = 3`, `2 + 3 = 5`, `30 / 6 = 5.0` y `5 > 5.0` → Falso, porque 5 no es *mayor* que 5. `¬Falso` → Verdadero. Al otro lado, `Falso ˄ ¬Falso` → `Falso ˄ Verdadero` → Falso. Por último, `Verdadero ˅ Falso` → **Verdadero**.

**Por qué (c), (d) y (e) no se pueden evaluar:**

- (c) `˅ ˄` juntos: el `˅` no tiene operando a su derecha.
- (d) Entre `Verdadero` y `¬Falso` no hay un operador que los una.
- (e) El `¬` del final no tiene nada a su derecha.

- **Concepto:** una expresión es **bien formada** cuando cada operador binario tiene un operando a cada lado, `¬` tiene uno a su derecha, entre dos valores hay un operador y los paréntesis están completos.
- **Para qué:** el computador no "adivina" lo que quisiste escribir. Si la expresión está mal formada, el programa no compila. Revisar la forma **antes** de calcular te ahorra tiempo.

---

## Pregunta 3 · Representar un rango

Considere la afirmación: **N es un número entero de tres cifras.**
¿Cuál expresión **NO** la representa adecuadamente?

- a. `(N ≥ -999 ˄ N ≤ -100) ˅ (N ≥ 100 ˄ N ≤ 999)`
- b. `(N > -1000 ˄ N < -99) ˅ (N > 99 ˄ N < 1000)`
- c. `(N ≥ -1000 ˄ N ≤ -99) ˅ (N ≥ 99 ˄ N ≤ 1000)`
- d. `(N > -1000 ˄ N ≤ -100) ˅ (N ≥ 100 ˄ N < 1000)`

**Respuesta correcta:** c

- **Lógica:** dibuja la recta numérica, marca los dos tramos y revisa si cada opción incluye un valor que no debería.
- **Concepto:** los enteros de tres cifras forman **dos tramos**: de −999 a −100 y de 100 a 999. Cada tramo se escribe con `˄`, y los dos tramos se unen con `˅`.
- **Por qué:** la opción c deja pasar −1000, −99, 99 y 1000, que **no** tienen tres cifras. Las opciones a, b y d dicen lo mismo de formas distintas: `≥ 100` equivale a `> 99`, y `≤ 999` equivale a `< 1000`.
- **Para qué:** las validaciones de datos ("la nota está entre 0 y 5", "el año tiene cuatro cifras") se escriben así.
- **Paso a paso para revisar:** prueba siempre los **bordes**, es decir, los valores justo dentro y justo fuera de cada tramo: −1000, −999, −100, −99, 99, 100, 999 y 1000.

---

## Pregunta 4 · Sacar un dígito con div y mod

Considere la afirmación: **D es igual al penúltimo dígito de un número natural N.**
¿Qué expresión la representa adecuadamente?

- a. `D = N mod 100`
- b. `D = N div 10`
- c. `D = (N div 10) mod 10`
- d. `D = N / 100`

**Respuesta correcta:** c. `D = (N div 10) mod 10`

- **Lógica:** "quitar dígitos de la derecha" se hace con `div 10`; "quedarse con el último" se hace con `mod 10`. Para el penúltimo, primero quitas uno y luego te quedas con el último.
- **Concepto:** `a div b` es el **cociente entero**: cuántos grupos completos de b caben en a. `a mod b` es el **residuo**: lo que sobra. Con b = 10, `N mod 10` es el último dígito y `N div 10` es el número sin su último dígito.
- **Paso a paso con N = 4721:** `4721 div 10 = 472` quita el 1, y `472 mod 10 = 2` toma el nuevo último dígito. Así, D = **2**.
- **Por qué:** la opción a da 21 (los dos últimos dígitos), la b da 472 y la d da 47.21, que ni siquiera es un entero.
- **Para qué:** con este truco puedes sumar los dígitos de un número, invertirlo, saber si es capicúa o contar sus cifras. Son ejercicios clásicos de ciclos.

---

## Pregunta 5 · Tipo de dato del resultado

Considere la expresión:

```
25 + (3 + 4) div 2 * (6 - 2) mod (9 div 3) + -4 * 6
```

¿Cuál será el tipo de dato del resultado?

- a. Real
- b. Lógico
- c. Entero
- d. Dependerá del orden escogido para realizar las operaciones.

**Respuesta correcta:** c. Entero

- **Lógica:** no hace falta calcular. Revisa si hay `/` o decimales (Real) o si al final hay una comparación o `¬ ˄ ˅` (Lógico). Si no hay nada de eso, es Entero.
- **Concepto:** el tipo del resultado lo deciden los **datos** y los **operadores**. Si todos los datos son enteros y solo se usan `+ - * div mod`, el resultado es entero. Si aparece una `/`, el resultado es real. Si al final hay una comparación o `¬ ˄ ˅`, el resultado es lógico.
- **Paso a paso:**
  1. Paréntesis: `(3 + 4) = 7`, `(6 - 2) = 4`, `(9 div 3) = 3`.
  2. `7 div 2 = 3`, luego `3 * 4 = 12`, luego `12 mod 3 = 0`. Son del mismo nivel, así que van de izquierda a derecha.
  3. `-4 * 6 = -24`.
  4. `25 + 0 + -24 = 1` → **1, un entero**.
- **Por qué no es d:** el orden cambia el **valor** si lo haces mal, pero nunca el **tipo**. Ninguna operación de esta expresión produce decimales.
- **Para qué:** declarar bien las variables (`Definir r Como Entero`) evita errores de tipo en PSeInt y en cualquier lenguaje.

---

## Pregunta 6 · Múltiplos y conectores

Considere la afirmación: **N es un número natural, múltiplo de 3 y múltiplo de 4.**
¿Qué expresión la representa adecuadamente?

- a. `¬(N mod 3 = 0) ˅ ¬(N mod 4 = 0)`
- b. `¬(N mod 3 = 0) ˄ ¬(N mod 4 = 0)`
- c. `N mod 3 = 0 ˅ N mod 4 = 0`
- d. `N mod 3 = 0 ˄ N mod 4 = 0`

**Respuesta correcta:** d

- **Lógica:** cada "múltiplo de" se vuelve `N mod k = 0`, y la palabra que las une ("y" u "o") elige el conector.
- **Concepto:** "N es múltiplo de k" se escribe `N mod k = 0`, porque al repartir N entre k no sobra nada. La palabra "**y**" exige que se cumplan las dos condiciones, y se escribe `˄`.
- **Por qué:** la opción c, con `˅`, acepta el 9, que es múltiplo de 3 pero no de 4. La b dice "no es múltiplo de 3 ni de 4". La a dice "no es múltiplo de ambos a la vez", que por De Morgan equivale a `¬(A ˄ B)`.
- **Paso a paso con N = 24:** `24 mod 3 = 0` → Verdadero, `24 mod 4 = 0` → Verdadero, y `Verdadero ˄ Verdadero` → **Verdadero**. Con N = 18: `18 mod 4 = 2` → Falso, así que el resultado es **Falso**.
- **Para qué:** este patrón resuelve problemas como "años bisiestos", "múltiplos de 15 (FizzBuzz)" y validaciones de pares e impares.

---

## Pregunta 7 · Evaluar una expresión aritmética

¿Cuál es el resultado de evaluar `53 div 8 * 5 + 11 * 2`?

- a. Falso
- b. 52
- c. 82
- d. 23

**Respuesta correcta:** b. 52

- **Lógica:** subraya primero los `* div mod`, resuélvelos de izquierda a derecha y suma al final.
- **Paso a paso:**
  1. `53 div 8 = 6`. `div` y `*` están en el mismo nivel, así que se resuelven de izquierda a derecha.
  2. `6 * 5 = 30`.
  3. `11 * 2 = 22`.
  4. `30 + 22 = 52`.
- **Por qué no las otras:** 82 sale de resolver todo de izquierda a derecha sin respetar la jerarquía (`30 + 11 = 41`, `41 * 2 = 82`). 23 sale de hacer `8 * 5` antes que `div`. "Falso" no tiene sentido, porque no hay ninguna comparación.
- **Para qué:** el computador **siempre** aplica la jerarquía. Si quieres otro orden, debes escribir paréntesis.

---

## Pregunta 8 · Tipo de problema

Se quiere calcular el perímetro de un rectángulo. **Se conocen las medidas de sus lados, a y b.** ¿Cuál afirmación es correcta?

- a. No corresponde a un problema porque no está claro lo que se conoce.
- b. No corresponde a un problema porque hace falta determinar lo que se quiere saber.
- c. Corresponde a un problema de tipo específico.
- d. Corresponde a un problema de tipo general.

**Respuesta correcta:** d. General

- **Lógica:** pregúntate si con otros valores de los datos el resultado cambiaría. Si cambia, el problema es general.
- **Concepto:** un problema es **general** cuando sus datos pueden tomar distintos valores, y es **específico** cuando todos los datos son valores fijos.
- **Por qué:** a y b son variables. La misma solución, `P = 2 * (a + b)`, sirve para cualquier rectángulo. Si el enunciado dijera "un rectángulo de 20 m por 35 m", sería específico.
- **Para qué:** en un problema general pides los datos con `Leer a, b`. Así tu algoritmo sirve para todos los casos, no solo para uno.

---

## Pregunta 9 · Constantes y variables

¿Cómo se denomina el dato cuyo valor **puede cambiar** durante la ejecución del algoritmo?

- a. Natural
- b. Constante
- c. Lógico
- d. Variable

**Respuesta correcta:** d. Variable

- **Lógica:** pregúntate si el dato puede tomar otro valor mientras el algoritmo corre. Si puede, es una variable.
- **Concepto:** una **variable** es un espacio de memoria cuyo valor puede cambiar mientras el algoritmo se ejecuta, como un contador, un acumulador o un dato leído. Una **constante** conserva el mismo valor de principio a fin, como π = 3.1416 o un IVA del 19 %.
- **Por qué:** "natural" y "lógico" no describen si el dato cambia o no; describen **qué tipo** de dato es.
- **Para qué:** declarar como constante lo que no cambia evita que el programa lo modifique por error y hace el código más claro.

---

## Pregunta 10 · Conjuntos de números

¿Cuál de las siguientes afirmaciones acerca de los **números enteros** es **falsa**?

- a. El conjunto de los números enteros es infinito.
- b. El cero (0) hace parte de los números enteros.
- c. Los números enteros pueden tener parte decimal.
- d. Los números enteros incluyen valores negativos.

**Respuesta correcta:** c

- **Lógica:** busca un contraejemplo. Si encuentras un caso que rompe la afirmación (2.5 no es entero), la afirmación es falsa.
- **Concepto:**
  - **Naturales:** 1, 2, 3, … Son infinitos, no tienen negativos ni decimales. Algunos autores incluyen el 0.
  - **Enteros:** …, −2, −1, 0, 1, 2, … Son infinitos, incluyen los negativos y el 0, y no tienen decimales.
  - **Reales:** cubren toda la recta numérica, con decimales (−3.75, 0.5, π).
- **Por qué:** un número con parte decimal, como 2.5, es real, no entero.
- **Para qué:** elegir el conjunto correcto define el tipo de variable (`Entero` o `Real`) y los valores válidos que debes aceptar al leer un dato.

---

### Idea clave del escenario

> Resuelve en este orden: paréntesis → signo → `* / div mod` → `+ -` → comparaciones → `¬` → `˄` → `˅`. Último dígito: `N mod 10`. Múltiplo de k: `N mod k = 0`. "Y" se escribe `˄` y "o" se escribe `˅`. Y prueba **siempre** los bordes.
