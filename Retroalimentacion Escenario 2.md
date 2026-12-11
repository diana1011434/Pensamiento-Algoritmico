# Retroalimentación Escenario 2

**Pensamiento Algorítmico · Actividad de puntos evaluables – Escenario 2**
Ing. Diana Carolina Arias Sosa

Para cada pregunta encuentras: el **concepto** que evalúa, **por qué** la respuesta es la correcta y **para qué** te sirve al programar.

---

## Pregunta 1 · Tipo de problema: la torta de chocolate

**Respuesta correcta:** Específico

- **Concepto:** un problema es **específico** cuando todos sus datos de entrada son valores fijos (constantes) y se conocen desde el enunciado.
- **Por qué:** la receta da todas las cantidades: 500 g de harina, 200 g de azúcar, 4 huevos y 200 g de chocolate. No hay ningún dato que cambie ni que falte. El resultado se calcula una sola vez y siempre es el mismo.
- **Para qué:** reconocer que un problema es específico te dice que no necesitas pedir datos al usuario (no hay `Leer`). Basta con asignar los valores y calcular. Si mañana la receta cambia, tendrías que reescribir el problema; esa es su limitación.

---

## Pregunta 2 · Partes de un algoritmo

**Respuesta correcta:** Entradas, instrucciones y salidas

- **Concepto:** todo algoritmo tiene tres partes: **entradas** (los datos que recibe), **instrucciones o proceso** (los pasos que transforman esos datos) y **salidas** (el resultado que entrega).
- **Por qué:** "datos" e "información" no son partes del algoritmo; son lo que entra y lo que sale. Lo que convierte una cosa en la otra son las **instrucciones**, y sin ellas no hay algoritmo.
- **Para qué:** antes de escribir pseudocódigo, pregúntate: ¿qué necesito saber? (entradas), ¿qué tengo que hacer? (instrucciones) y ¿qué debo mostrar? (salidas). Esa plantilla organiza cualquier solución en PSeInt o Python.

---

## Pregunta 3 · Problemas con datos de entrada constantes

**Respuesta correcta:** específicos

- **Concepto:** es la definición formal del tipo de problema que aparece en las preguntas 1, 4 y 5. **Específico** = todos los datos son constantes. **General** = al menos un dato es variable o desconocido y cambia de un caso a otro.
- **Por qué:** "ordenados" y "finitos" no son una clasificación de problemas. "Generales" es justo lo contrario: datos que varían.
- **Para qué:** esta definición es la regla que debes aplicar a cada enunciado. Busca los datos y pregúntate: ¿todos tienen un valor fijo? Si la respuesta es sí, es específico.

---

## Pregunta 4 · Tipo de problema: la herencia

**Respuesta correcta:** Específico

- **Concepto:** se aplica la misma regla de la pregunta 3. Todos los datos deben ser constantes y conocidos.
- **Por qué:** el enunciado da el valor total de la herencia ($30.000) y el número de hijos (3). Ambos son fijos, así que el resultado siempre es el mismo: $30.000 / 3 = **$10.000** para cada hijo. **Error frecuente:** responder "general" porque la palabra "dividir" suena a fórmula general. Lo que define el tipo de problema no es la operación, sino si los **datos** cambian o no.
- **Para qué:** si este problema fuera general, el enunciado diría algo como "una herencia de cualquier valor entre *n* hijos", y en el algoritmo tendrías que pedir con `Leer` el valor y el número de hijos. Como es específico, solo asignas y calculas.

---

## Pregunta 5 · Tipo de problema: el corredor

**Respuesta correcta:** General

- **Concepto:** un problema es **general** cuando por lo menos uno de sus datos no es fijo y puede tomar distintos valores.
- **Por qué:** solo se conoce la velocidad (8 m/s), pero el tiempo es "un tiempo determinado" sin valor. Como la distancia = velocidad × tiempo depende de un dato que cambia, el resultado cambia en cada caso. Compárala con la pregunta 4: allí todos los datos tenían valor; aquí falta uno.
- **Para qué:** los problemas generales son los que más se programan, porque una sola solución sirve para muchos casos. En el algoritmo, el dato variable se pide con `Leer tiempo` y luego se calcula `distancia <- 8 * tiempo`.

---

## Pregunta 6 · Tipo de dato que NO es numérico

**Respuesta correcta:** lógico

- **Concepto:** los datos **numéricos** guardan cantidades (natural, entero y real). El dato **lógico** solo guarda dos valores: verdadero o falso.
- **Por qué:** con un dato lógico no se pueden hacer sumas ni medir cantidades; solo se responde sí o no a una condición. Natural, entero y real son números.
- **Para qué:** elegir bien el tipo de dato evita errores y ahorra memoria. Por ejemplo, la edad se guarda como entero, el promedio como real y "¿está matriculado?" como lógico.

---

## Pregunta 7 · Operadores que toman y retornan números

**Respuesta correcta:** Aritméticos

- **Concepto:** los operadores **aritméticos** (+, −, ×, /, %, ^) reciben números y devuelven un número.
- **Por qué:** los **relacionales** (<, >, =, ≠) reciben números pero devuelven un valor lógico (verdadero o falso). Los **lógicos** (Y, O, NO) reciben y devuelven valores lógicos. "Ternario" describe cuántos operandos tiene un operador, no qué tipo de dato devuelve.
- **Para qué:** saber qué devuelve cada operador te permite construir expresiones válidas. Por ejemplo, en `(nota1 + nota2) / 2 >= 3` primero actúan los aritméticos, que dan un número, y luego el relacional, que da verdadero o falso.

---

## Pregunta 8 · Otro nombre de los datos lógicos

**Respuesta correcta:** Booleanos

- **Concepto:** los datos lógicos también se llaman **booleanos**, en honor a George Boole, el matemático que creó el álgebra de la lógica.
- **Por qué:** solo pueden tomar dos valores, verdadero o falso, que son la base del álgebra de Boole. No son especiales, alfabéticos ni numéricos.
- **Para qué:** en programación vas a ver este término siempre: `bool` en Python (`True` / `False`) y `Logico` en PSeInt. Además, todas las decisiones (`Si…Entonces`) y los ciclos (`Mientras`) funcionan con expresiones booleanas.

---

## Pregunta 9 · Elegir el tipo de dato

**Respuestas correctas:**

| Situación | Tipo de dato | Por qué |
|---|---|---|
| Número de habitaciones de una casa | **Numérico** (entero) | Es una cantidad que se cuenta y no tiene decimales: no existen 2,5 habitaciones. |
| Si el usuario aceptó los términos y condiciones | **Lógico** | Solo hay dos respuestas posibles: aceptó (verdadero) o no aceptó (falso). |
| Título académico de una persona | **Caracter** (cadena de texto) | Es texto, como "Ingeniera de Sistemas", y no se opera matemáticamente. |

- **Concepto:** el tipo de dato se elige según **qué información guarda** la variable y **qué operaciones** vas a hacer con ella.
- **Para qué:** el tipo de dato define qué puedes hacer con la variable: sumar números, comparar booleanos o concatenar texto. Si eliges mal, aparecen errores; por ejemplo, intentar sumar un texto.

---

## Pregunta 10 · Tipo de operador: la multiplicación

**Respuesta correcta:** Aritmético y binario

- **Concepto:** los operadores se clasifican de dos formas. Según **el tipo de dato** que manejan pueden ser aritméticos, relacionales o lógicos. Según **cuántos operandos** usan pueden ser unarios (1), binarios (2) o ternarios (3).
- **Por qué:** la multiplicación opera dos números (`a * b`), por eso es **binaria**, y devuelve un número, por eso es **aritmética**. Un operador unario sería, por ejemplo, el signo negativo (`-a`) o el NO lógico.
- **Para qué:** esta doble clasificación te ayuda a leer y escribir expresiones sin errores de sintaxis y a entender la jerarquía de operaciones cuando una expresión combina varios operadores.

---

### Idea clave del escenario

> Para clasificar un problema, mira los **datos**: si todos son fijos, es **específico**; si alguno cambia, es **general**. Para elegir un tipo de dato o un operador, pregúntate **qué guarda** y **qué devuelve**.
