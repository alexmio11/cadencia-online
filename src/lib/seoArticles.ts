export type SeoArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  coverAlt: string;
  publishedAt: string;
  readingTime: string;
  content: string;
  related: string[];
  status: 'borrador' | 'publicado';
};

export const ARTICLE_IMAGES = [
  {
    src: '/cadencia_og_1200x630.jpg',
    alt: 'Cadencia, plataforma de teoría musical gamificada',
    credit: 'Imagen de Cadencia',
  },
  {
    src: 'https://images.pexels.com/photos/6671422/pexels-photo-6671422.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Persona estudiando y escribiendo sobre una partitura',
    credit: 'Foto de Tima Miroshnichenko en Pexels',
  },
  {
    src: 'https://images.pexels.com/photos/6671386/pexels-photo-6671386.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Partituras y auriculares preparados para estudiar música',
    credit: 'Foto de Tima Miroshnichenko en Pexels',
  },
  {
    src: 'https://images.pexels.com/photos/4231581/pexels-photo-4231581.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Teclas de piano junto a una partitura musical',
    credit: 'Foto de Jana T. en Pexels',
  },
  {
    src: 'https://images.pexels.com/photos/7521230/pexels-photo-7521230.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Mano pasando una página de partitura sobre un piano',
    credit: 'Foto de Pavel Danilyuk en Pexels',
  },
];

const GUIA_ARTICLE_CONTENT = `# Guía de Teoría Musical: pentagrama, figuras, alteraciones e intervalos

Esta guía reúne los fundamentos que necesitas para practicar con los minijuegos de Cadencia. Úsala como consulta rápida: cuando un ejercicio se resista, vuelve aquí, repasa el concepto y vuelve a intentarlo.

## Cómo leer el pentagrama (Clave de Sol)

El pentagrama es el conjunto de cinco líneas y cuatro espacios donde se escriben las notas musicales. En Clave de Sol, las notas se leen de abajo hacia arriba.

### Las líneas del pentagrama

De abajo hacia arriba, las cinco líneas corresponden a las notas **Mi, Sol, Si, Re, Fa**. Un truco para memorizarlas: *«Mi Sol Si Re Fa»*.

### Los espacios del pentagrama

De abajo hacia arriba, los cuatro espacios corresponden a las notas **Fa, La, Do, Mi**. Para recordarlas: *«Fa La Do Mi»*.

### Líneas adicionales

Cuando una nota es más grave o más aguda que el pentagrama, se añaden **líneas adicionales** cortas encima o debajo. El **Do central** (Do4) se escribe en una línea adicional por debajo del pentagrama.

## Duraciones de las notas

La duración de una nota indica cuánto tiempo debe sonar. Se representa con la forma de la nota en el pentagrama.

| Figura | Duración |
| --- | --- |
| Redonda | 4 tiempos |
| Blanca | 2 tiempos |
| Negra | 1 tiempo |
| Corchea | ½ tiempo |
| Semicorchea | ¼ de tiempo |

Cada valor dura la mitad que el anterior: una blanca dura lo mismo que dos negras, y una negra dura lo mismo que dos corcheas.

### Silencios

Así como existen notas, existen **silencios**: símbolos que indican cuánto tiempo NO se debe tocar. Cada tipo de nota tiene su silencio equivalente con la misma duración.

## Notas especiales y alteraciones

Las alteraciones son símbolos que modifican la altura de una nota natural medio tono (un semitono) hacia arriba o hacia abajo, o que restauran su altura original.

| Símbolo | Efecto | Ejemplo |
| --- | --- | --- |
| Sostenido (♯) | sube la nota 1 semitono | Do → Do♯ |
| Bemol (♭) | baja la nota 1 semitono | Mi → Mi♭ |
| Becuadro (♮) | restaura la nota natural | Do♯ → Do |

### Qué significa cada uno

El **sostenido (♯)** sube una nota natural un semitono. Por ejemplo, **Do♯** suena justo después de Do, más agudo.

El **bemol (♭)** baja una nota natural un semitono. Por ejemplo, **Mi♭** suena justo antes de Mi, más grave.

El **becuadro (♮)** anula un sostenido o bemol anterior y devuelve la nota a su estado natural. Se usa sobre todo después de que una alteración ya se haya aplicado en el compás.

### Consejos para los juegos

**En Lectura de Partitura:** fíjate si delante de la nota hay un pequeño símbolo. Un rombo relleno con una línea hacia arriba a la derecha es un **♯** y la nota será «sostenida»; con curvas suaves hacia la izquierda es un **♭** y será «bemol». Si la nota no tiene símbolo delante, es natural. Al responder, elige la opción que incluye el símbolo cuando lo veas (por ejemplo «Fa♯», no «Fa»).

**En Entrenamiento Auditivo:** escucha si la segunda nota suena «más tensa» o «fuera del tono natural». Un truco útil: canta mentalmente la nota que escuchaste y compárala con la versión natural que conoces; si es ligeramente más aguda, es sostenido; si es más grave, es bemol.

**En Armar la Partitura:** antes de elegir la nota que falta, mira las notas vecinas. Si alguna lleva alteración en el mismo compás, es probable que la nota faltante también la lleve o que el becuadro la cancele. Busca coherencia melódica: si la melodía sube por grados (Do, Re, Mi…), la nota que falta seguirá ese patrón.

## Intervalos musicales

Un intervalo es la distancia entre dos notas. Se nombra con un número (2ª, 3ª, 5ª…) y una cualidad (mayor, menor, justa, etc.).

| Intervalo | Distancia | Ejemplo |
| --- | --- | --- |
| 2ª menor | 1 semitono | Do – Re♭ |
| 2ª mayor | 2 semitonos | Do – Re |
| 3ª menor | 3 semitonos | Do – Mi♭ |
| 3ª mayor | 4 semitonos | Do – Mi |
| 4ª justa | 5 semitonos | Do – Fa |
| 5ª justa | 7 semitonos | Do – Sol |
| 6ª mayor | 9 semitonos | Do – La |
| 8ª (octava) | 12 semitonos | Do – Do |

### Cómo se cuentan

El número del intervalo se cuenta incluyendo ambas notas. Por ejemplo, de **Do a Mi** hay una 3ª (Do=1, Re=2, Mi=3). La cualidad (mayor, menor, justa) depende de la cantidad de semitonos entre las dos notas.

### Melódico vs. armónico

Un intervalo **melódico** se forma cuando las dos notas suenan una tras otra. Un intervalo **armónico** se forma cuando suenan al mismo tiempo (como en un acorde).

## Pon la guía en práctica

Cada sección de esta guía se conecta con un minijuego de Cadencia. Lee el fundamento, entra al ejercicio relacionado y comprueba cuánto has comprendido: [practicar ahora en Cadencia](https://cadencia-online.netlify.app/).
`;

const MAIN_ARTICLE = `# Aprender teoría musical jugando: descubre una forma divertida de aprender música con Cadencia

¿Alguna vez has intentado aprender teoría musical y has sentido que todo son notas, pentagramas, figuras y conceptos difíciles de recordar? No eres el único. Muchas personas comienzan a estudiar música con ilusión, pero cuando llega el momento de aprender a leer partituras, reconocer notas o entrenar el oído musical, pueden encontrarse con una dificultad: necesitan practicar constantemente para comprender y recordar lo que están aprendiendo.

La buena noticia es que aprender música no tiene por qué consistir únicamente en leer libros, memorizar conceptos o repetir ejercicios tradicionales. También es posible **aprender teoría musical jugando**, utilizando actividades interactivas que convierten la práctica en una experiencia más entretenida.

Imagina poder practicar la lectura musical, reconocer sonidos y aprender las notas del pentagrama mientras superas niveles, completas desafíos y mantienes una racha de días de práctica. Esa es precisamente la idea detrás de **Cadencia**, una aplicación web que ayuda a estudiantes de música a reforzar sus conocimientos mediante tres minijuegos educativos.

Su propósito es sencillo: ofrecer una manera diferente de practicar música, tanto para quienes están comenzando como para quienes ya reciben clases con un profesor y quieren seguir aprendiendo fuera del aula.

Puedes conocerla aquí: [Visitar Cadencia y comenzar a aprender música jugando](https://cadencia-online.netlify.app/).

[IMAGEN 1: Captura principal de Cadencia mostrando su página de inicio.]

## ¿Qué es la teoría musical y por qué es importante aprenderla?

La teoría musical es el conjunto de conocimientos que nos permite comprender cómo funciona la música. Nos ayuda a interpretar las notas, entender los ritmos, reconocer las relaciones entre sonidos y comprender cómo se organizan los elementos que encontramos en una composición musical.

Cuando comenzamos a estudiar música, es habitual concentrarnos en aprender a tocar un instrumento. Queremos tocar nuestras primeras canciones, reconocer melodías y conseguir que nuestros dedos respondan correctamente. Sin embargo, detrás de todo eso existe un lenguaje musical que nos permite entender lo que estamos interpretando.

Aprender teoría musical nos ayuda a desarrollar ese lenguaje. Cuando observamos una partitura, no estamos viendo simplemente símbolos colocados sobre unas líneas: estamos viendo información que representa sonidos, alturas, duraciones y otras indicaciones necesarias para interpretar una pieza musical.

Por eso, aprender teoría musical no debería entenderse como una obligación independiente de tocar un instrumento. Es una herramienta que complementa nuestra formación musical y facilita que podamos comprender lo que hacemos.

### Los fundamentos del lenguaje musical

Existen diferentes conceptos que forman parte de los conocimientos básicos de teoría musical:

- **Las notas musicales:** do, re, mi, fa, sol, la y si identifican las alturas de los sonidos.
- **El pentagrama:** está formado por cinco líneas y cuatro espacios donde se representan las notas.
- **Las claves musicales:** permiten determinar qué notas corresponden a las líneas y espacios.
- **Las figuras musicales:** representan la duración de los sonidos y los silencios.
- **El ritmo:** organiza los sonidos y silencios a lo largo del tiempo.
- **La lectura musical:** consiste en interpretar los símbolos de una partitura y relacionarlos con los sonidos correspondientes.

No es necesario dominar todos estos conceptos desde el primer día. Lo importante es comprenderlos progresivamente y practicar cada habilidad hasta familiarizarnos con ella.

### Por qué aprender teoría musical facilita la práctica de un instrumento

Cuando aprendemos a tocar piano, guitarra, violín u otro instrumento, podemos encontrarnos con partituras que al principio parecen difíciles de interpretar. Conocer las notas musicales y comprender cómo funciona el pentagrama nos permite identificar con mayor facilidad qué debemos tocar.

También desarrollamos una mejor relación entre lo que vemos escrito y lo que escuchamos. Una de las mejores maneras de reforzar estos conocimientos consiste en combinar las explicaciones de un profesor con ejercicios prácticos. Así, lo que aprendemos durante una clase no se queda únicamente en la teoría: podemos volver a practicarlo por nuestra cuenta.

## ¿Se puede aprender música jugando?

¡Por supuesto! Los juegos pueden convertirse en una herramienta interesante para practicar conocimientos musicales, especialmente cuando nos permiten interactuar directamente con los conceptos que estamos estudiando.

En lugar de limitarnos a leer que una nota se encuentra en determinada línea del pentagrama, podemos participar en una actividad donde debemos reconocerla y seleccionar la respuesta correcta. En lugar de estudiar únicamente la definición del oído musical, podemos realizar ejercicios donde escuchamos diferentes sonidos e intentamos identificarlos.

La diferencia está en que pasamos de recibir información a utilizarla activamente. Esto no significa que jugar sea suficiente para dominar toda la teoría musical: la explicación, la orientación y la práctica con un profesor siguen siendo importantes. Sin embargo, los juegos educativos aportan una forma adicional de reforzar lo aprendido.

### Cómo funciona el aprendizaje musical mediante juegos

Un juego musical puede plantear diferentes desafíos dependiendo de la habilidad que queramos practicar:

1. Aparece una nota en el pentagrama o un estímulo sonoro.
2. El estudiante observa o escucha con atención.
3. Selecciona la respuesta que considera correcta.
4. El juego indica si ha acertado.
5. Continúa practicando con nuevos ejercicios.

Este tipo de dinámica permite repetir una actividad varias veces y familiarizarse con los conceptos. También convierte cada ejercicio en un pequeño desafío con un objetivo concreto.

### La importancia de practicar de forma progresiva

Uno de los errores que podemos cometer cuando aprendemos música es intentar avanzar demasiado rápido. Si todavía nos cuesta reconocer las notas del pentagrama, comenzar directamente con ejercicios complicados puede resultar frustrante.

Por eso, es conveniente que los juegos de teoría musical tengan diferentes niveles de dificultad.

| Nivel | Objetivo |
| --- | --- |
| Fácil | Familiarizarse con los conceptos básicos. |
| Intermedio | Resolver ejercicios con mayor variedad y dificultad. |
| Difícil | Poner a prueba los conocimientos adquiridos. |
| Experto | Integrar varias habilidades y resolver desafíos complejos. |

Esta organización también está presente en Cadencia. Sus tres minijuegos cuentan con dificultad adaptativa para que cada persona pueda practicar desde ejercicios sencillos hasta desafíos más exigentes.

### Cómo combinar los juegos musicales con las clases de música

Los juegos musicales funcionan especialmente bien como complemento de las clases tradicionales. Durante una clase podemos estudiar las notas, practicar partituras y aprender a reconocer diferentes sonidos. Cuando terminamos, podemos continuar practicando esos conocimientos mediante actividades interactivas.

El juego no sustituye al profesor ni pretende convertirse en un curso completo de formación musical. Su función es ofrecer una oportunidad adicional para practicar. Esta es precisamente la filosofía de Cadencia: crear una herramienta que permita a niños, jóvenes y adultos reforzar sus habilidades musicales de una manera más dinámica.

Puedes conocerla aquí: [Prueba Cadencia y sus minijuegos de teoría musical](https://cadencia-online.netlify.app/).

## 3 habilidades musicales que puedes desarrollar jugando

Aprender música implica desarrollar diferentes habilidades. No basta con conocer el nombre de las notas o memorizar algunos conceptos: también necesitamos relacionar lo que vemos con lo que escuchamos.

En Cadencia hemos organizado la experiencia alrededor de tres minijuegos que permiten practicar aspectos fundamentales del aprendizaje musical: la lectura, la percepción auditiva y el reconocimiento de las notas en el pentagrama.

### Aprender a leer música y reconocer las notas

La lectura musical es una de las primeras habilidades que necesitamos desarrollar cuando comenzamos a estudiar un instrumento. Al principio, observar una partitura puede resultar complicado: tenemos que identificar las notas, comprender su posición y relacionar los símbolos escritos con los sonidos que representan.

Una buena manera de practicar consiste en realizar ejercicios de identificación de notas. Podemos comenzar con actividades sencillas donde aparecen pocas notas y, conforme adquirimos familiaridad, aumentar la dificultad.

Algunas actividades que podemos utilizar son:

- Identificar notas musicales en el pentagrama.
- Reconocer la posición de las notas en líneas y espacios.
- Practicar la lectura de notas mediante preguntas interactivas.
- Resolver desafíos de reconocimiento musical.
- Repetir ejercicios para familiarizarnos con las posiciones.

En Cadencia contamos con un minijuego dedicado a la lectura musical, con niveles de dificultad progresiva.

[IMAGEN 2: Captura del primer minijuego de Cadencia, dedicado a aprender a leer música.]

### Entrenar el oído musical y reconocer sonidos

Otra habilidad importante es el oído musical. Cuando escuchamos una canción, nuestro cerebro procesa diferentes sonidos, melodías, ritmos y relaciones entre notas. Con la práctica, podemos desarrollar nuestra capacidad para reconocer y diferenciar elementos musicales.

El entrenamiento auditivo consiste en realizar ejercicios que nos ayuden a prestar atención a lo que escuchamos. Podemos escuchar dos sonidos e intentar reconocer si son iguales o diferentes, identificar notas, comparar alturas o reconocer intervalos.

Algunas formas de entrenar el oído musical son:

- Escuchar sonidos y prestar atención a sus diferencias.
- Reconocer notas mediante ejercicios auditivos.
- Comparar diferentes alturas de sonido.
- Repetir ejercicios de escucha.
- Practicar la identificación de sonidos de manera progresiva.

En Cadencia hemos incorporado un minijuego dedicado a preparar el oído musical. Su objetivo es ofrecer una experiencia práctica para trabajar la percepción auditiva mediante desafíos.

[IMAGEN 3: Captura del segundo minijuego de Cadencia, dedicado al entrenamiento del oído musical.]

### Aprender las notas en el pentagrama

El pentagrama está formado por cinco líneas horizontales y cuatro espacios. Sobre ellos se representan las notas musicales, cuya posición permite identificar su altura según la clave utilizada.

Para alguien que está comenzando, recordar dónde se encuentra cada nota puede convertirse en un desafío. Practicar mediante ejercicios interactivos ayuda a familiarizarse con la distribución de las notas.

Podemos trabajar con actividades como:

1. Observar la posición de una nota en el pentagrama.
2. Identificar su nombre.
3. Seleccionar la respuesta correspondiente.
4. Comprobar si hemos acertado.
5. Repetir el ejercicio con nuevas posiciones.

En Cadencia también hemos desarrollado un minijuego específico para reconocer las notas en el pentagrama. Podemos alternar entre las tres actividades y practicar diferentes aspectos de la teoría musical sin depender de un único tipo de ejercicio.

[IMAGEN 4: Captura del tercer minijuego de Cadencia, dedicado a reconocer notas en el pentagrama.]

## Juegos para aprender teoría musical desde cero

Si estamos buscando juegos para aprender teoría musical desde cero, lo primero que debemos tener en cuenta es que no todos los ejercicios trabajan las mismas habilidades. Algunos se centran en la lectura de notas, otros en el reconocimiento auditivo y otros en comprender cómo se representan los sonidos mediante la escritura musical.

Un buen recurso educativo debe permitirnos entender las instrucciones, realizar ejercicios y avanzar de manera ordenada. También es importante que las actividades no sean demasiado complicadas al principio.

### Juegos para identificar notas musicales

Los juegos de identificación de notas son una alternativa interesante para quienes desean mejorar su lectura musical. Su dinámica puede ser sencilla: aparece una nota en el pentagrama y debemos seleccionar su nombre.

Podemos comenzar identificando unas pocas notas y después ampliar el número de posibilidades. Algunas actividades son reconocer notas en líneas, identificar notas en espacios, diferenciar posiciones y resolver cuestionarios de lectura musical.

Lo importante es no intentar memorizar todo de golpe. Es preferible practicar varias veces y avanzar gradualmente.

### Juegos para desarrollar el oído musical

Los juegos de entrenamiento auditivo nos permiten trabajar la capacidad de reconocer sonidos. A diferencia de los ejercicios visuales, aquí necesitamos prestar atención a lo que escuchamos.

Podemos encontrar actividades donde debemos identificar sonidos, comparar notas o reconocer diferencias entre estímulos auditivos. Una recomendación es realizar los ejercicios sin distraernos con otras actividades, porque la atención es importante cuando intentamos identificar diferencias entre sonidos.

En Cadencia hemos dedicado uno de nuestros tres minijuegos precisamente a esta área, para que el usuario pueda alternar entre la práctica visual y auditiva.

### Ejercicios interactivos para practicar el pentagrama

Aprender a reconocer las notas del pentagrama requiere familiarizarse con sus posiciones. Los ejercicios interactivos permiten comprobar las respuestas durante la actividad y reconocer cuándo necesitamos volver a practicar.

En Cadencia incorporamos un minijuego específico para esta habilidad porque consideramos importante que el estudiante tenga un espacio donde pueda concentrarse en reconocer las notas.

Si quieres probar este tipo de aprendizaje, puedes visitar [Cadencia, nuestra aplicación web de juegos musicales](https://cadencia-online.netlify.app/).

## Cómo aprender teoría musical paso a paso

Una de las mejores maneras de comenzar a aprender teoría musical es establecer una rutina de práctica. No necesitamos dedicar varias horas al día desde el primer momento: podemos comenzar con sesiones cortas y concentrarnos en una habilidad específica.

### Comienza con ejercicios de nivel fácil

Cuando entramos por primera vez a una aplicación de aprendizaje musical, lo recomendable es comenzar por los ejercicios más sencillos. Esto nos permite conocer la dinámica y familiarizarnos con los conceptos.

En Cadencia los minijuegos avanzan por dificultades progresivas:

- **Fácil:** para familiarizarse con los ejercicios.
- **Intermedio:** para continuar con desafíos de mayor dificultad.
- **Difícil:** para poner a prueba los conocimientos.
- **Experto:** para integrar habilidades y afrontar ejercicios exigentes.

No es necesario pasar al siguiente nivel inmediatamente. Podemos repetir los ejercicios que consideremos necesarios antes de aumentar la dificultad.

### Avanza hacia niveles intermedios y difíciles

Una vez que nos sentimos cómodos con los ejercicios iniciales, podemos probar niveles más exigentes. En esta etapa es importante prestar atención a nuestros errores. Si todavía confundimos algunas notas, podemos regresar a los ejercicios anteriores y reforzar ese conocimiento.

El objetivo no es terminar todos los niveles lo más rápido posible, sino practicar y comprender los conceptos musicales.

[IMAGEN 5: Captura de los niveles de dificultad de Cadencia.]

### Practica diariamente y construye una racha

La constancia es uno de los aspectos importantes del aprendizaje musical. Establecer pequeños objetivos diarios puede ayudarnos a mantener una rutina. Podemos dedicar unos minutos a practicar lectura musical, realizar algunos ejercicios auditivos y terminar con una actividad de reconocimiento de notas.

No es necesario completar una sesión extensa todos los días. La idea es convertir los ejercicios musicales en una actividad a la que podamos regresar regularmente. Las rachas de días añaden un componente motivador y permiten llevar una continuidad de la práctica.

[IMAGEN 6: Captura de la función de rachas de días de Cadencia.]

### Aprende de tus errores y refuerza la teoría

Equivocarse es una parte natural del aprendizaje. Cuando estamos practicando teoría musical, podemos confundir una nota, interpretar incorrectamente un ejercicio o no reconocer un sonido. En lugar de abandonar, podemos aprovechar el error para identificar qué necesitamos reforzar.

Si el usuario falla tres veces consecutivas en un minijuego, Cadencia muestra una ventana que lo dirige a la Guía de Teoría Musical. Allí encuentra explicaciones relacionadas con los ejercicios y consejos para comprender cómo realizarlos.

Cuando una persona se equivoca repetidamente, puede necesitar algo más que volver a intentarlo: necesita orientación. Por eso, Cadencia conecta los minijuegos con una sección teórica que sirve como apoyo durante la práctica.

[IMAGEN 7: Captura del aviso que aparece después de tres errores consecutivos y de la guía a la que dirige.]

## ¿Para quién están diseñados los juegos de aprendizaje musical?

Aprender música no es una actividad exclusiva de los niños. Jóvenes y adultos también pueden comenzar a estudiar teoría musical, mejorar sus conocimientos o reforzar habilidades que ya han desarrollado.

En Cadencia hemos pensado la aplicación para personas que están comenzando a estudiar música y para estudiantes que desean complementar sus clases.

### Niños y adolescentes que comienzan a aprender música

Los niños y adolescentes que empiezan a estudiar música suelen encontrarse con conceptos nuevos, como las notas, las claves y el pentagrama. Los juegos permiten introducir una dinámica diferente: observar, escuchar, responder y volver a intentarlo.

Para padres y profesores, este tipo de herramientas puede representar un complemento interesante para las actividades musicales que los estudiantes realizan en sus clases.

### Jóvenes que estudian un instrumento musical

Los jóvenes que estudian piano, guitarra, violín u otros instrumentos necesitan desarrollar lectura musical y percepción auditiva. Si durante una clase han estudiado las notas del pentagrama, pueden utilizar un juego musical para practicar su identificación y alternar entre habilidades específicas.

Cadencia está pensada precisamente para ofrecer esta posibilidad mediante sus tres minijuegos.

### Adultos que quieren reforzar sus conocimientos

Nunca es tarde para comenzar a aprender música. Hay adultos que desean estudiar un instrumento, retomar conocimientos de su infancia o comprender cómo funciona la música.

No importa si estamos comenzando desde cero o si ya tenemos algunos conocimientos. Podemos utilizar los ejercicios para identificar qué aspectos necesitamos reforzar y avanzar conforme nos sintamos preparados.

Si tienes curiosidad por conocer una herramienta de este tipo, puedes visitar [Cadencia y explorar sus juegos para aprender teoría musical](https://cadencia-online.netlify.app/).

## Cómo complementar tus clases de música con juegos interactivos

Una aplicación de juegos musicales no tiene por qué reemplazar las clases con un profesor. Aprender música implica comprender conceptos, desarrollar habilidades interpretativas y recibir orientación cuando encontramos dificultades.

Sin embargo, una clase tiene una duración determinada. Cuando termina, todavía podemos necesitar practicar lo aprendido. Aquí es donde entran las aplicaciones educativas.

### Practica fuera del horario de clases

Si durante una clase estamos aprendiendo a reconocer las notas en el pentagrama, podemos continuar reforzando ese conocimiento mediante ejercicios interactivos cuando llegamos a casa.

Lo mismo sucede con el oído musical. Podemos complementar las explicaciones recibidas con ejercicios de escucha y reconocimiento de sonidos.

### Refuerza los conocimientos que aprendes con tu profesor

Una buena estrategia consiste en relacionar los ejercicios de la aplicación con los temas que estamos estudiando.

| Lo que estudias en clase | Lo que puedes practicar |
| --- | --- |
| Lectura musical | Reconocimiento de notas. |
| Pentagrama | Identificación de notas en líneas y espacios. |
| Educación auditiva | Reconocimiento y diferenciación de sonidos. |
| Fundamentos musicales | Ejercicios relacionados con los conceptos estudiados. |

Esta relación permite utilizar los juegos como una herramienta de apoyo y comentar con nuestro profesor qué actividades estamos realizando y qué dificultades encontramos.

### Convierte la práctica musical en un hábito

Una de las dificultades más habituales al aprender cualquier habilidad es mantener la constancia. Por eso, resulta útil establecer objetivos pequeños y realistas: dedicar unos minutos a la lectura musical, realizar un ejercicio auditivo, practicar el reconocimiento de notas y revisar los errores cometidos.

Las rachas de días de Cadencia acompañan esta idea como un elemento de continuidad. No se trata de convertir la música en una obligación, sino de incorporar pequeños momentos de práctica dentro de nuestra rutina.

## Preguntas frecuentes sobre aprender teoría musical jugando

### ¿Puedo aprender teoría musical sin saber tocar un instrumento?

Sí. No es necesario saber tocar un instrumento para comenzar a estudiar teoría musical. Podemos aprender conceptos como las notas, el pentagrama, las figuras musicales y otros fundamentos antes de comenzar a interpretar.

### ¿Cuánto tiempo debo practicar música diariamente?

No existe una cantidad universal. Depende de nuestra disponibilidad, objetivos y nivel. Podemos comenzar con sesiones cortas, practicar con atención y mantener una continuidad razonable.

### ¿Los juegos musicales sirven para principiantes?

Sí. Son una alternativa para quienes están comenzando siempre que las actividades estén adaptadas a su nivel. Cadencia incluye dificultades progresivas en sus tres minijuegos para practicar diferentes habilidades.

### ¿Puedo aprender a leer partituras jugando?

Los juegos pueden ayudarte a practicar el reconocimiento de notas y otros elementos relacionados con la lectura musical. Sin embargo, también conviene comprender las claves, figuras, silencios y ritmo mediante explicaciones teóricas y orientación musical.

### ¿Los juegos reemplazan las clases con un profesor?

No. Los juegos musicales son herramientas complementarias. Un profesor puede explicar conceptos, resolver dudas, corregir errores y orientar el proceso de aprendizaje.

### ¿Qué es Cadencia y cómo puedo utilizarla para aprender música?

Cadencia es una aplicación web educativa para practicar diferentes habilidades musicales mediante tres minijuegos: leer música, preparar el oído y reconocer notas en el pentagrama.

Cada minijuego cuenta con dificultad progresiva, rachas de días y una guía de teoría que aparece como apoyo cuando el usuario comete tres errores consecutivos.

Puedes acceder directamente desde aquí: [Entrar a Cadencia y probar los minijuegos musicales](https://cadencia-online.netlify.app/).

## Conclusión: aprender música puede ser una experiencia divertida

Aprender teoría musical no tiene por qué convertirse en una actividad aburrida o complicada. Aunque necesitamos comprender conceptos, memorizar referencias y dedicar tiempo a practicar, también podemos utilizar herramientas interactivas que hagan este proceso más dinámico.

Los juegos musicales ofrecen una manera diferente de acercarnos a la música. Podemos practicar la lectura de notas, entrenar el oído y aprender a reconocer las posiciones del pentagrama mediante actividades que nos invitan a participar.

Precisamente con esa idea nació Cadencia. Sus tres minijuegos permiten trabajar diferentes habilidades musicales, mientras que las rachas de días ofrecen un elemento adicional de motivación y la sección de teoría permite consultar una guía cuando encontramos dificultades.

Si estás aprendiendo música, estudias un instrumento o simplemente quieres conocer el lenguaje musical, te invitamos a descubrir una manera diferente de practicar. No necesitas esperar a tu próxima clase para seguir aprendiendo: puedes dedicar unos minutos a practicar, superar desafíos y continuar desarrollando tus conocimientos.

### ¡Empieza a aprender música jugando con Cadencia!

Descubre nuestros tres minijuegos, practica a tu ritmo y pon a prueba tus conocimientos musicales.

[VISITAR CADENCIA Y COMENZAR A PRACTICAR](https://cadencia-online.netlify.app/)
`;

export const SEO_ARTICLES: SeoArticle[] = [
  {
    id: 'guia',
    slug: 'guia',
    title: 'Guía de Teoría Musical: pentagrama, figuras, alteraciones e intervalos',
    excerpt: 'La guía completa de Cadencia: aprende a leer el pentagrama, las duraciones, las alteraciones y los intervalos antes de practicar con los juegos.',
    category: 'Guía del juego',
    coverImage: '/cadencia_og_1200x630.jpg',
    coverAlt: 'Guía de teoría musical de Cadencia',
    publishedAt: '2026-12-06',
    readingTime: '9 min de lectura',
    content: GUIA_ARTICLE_CONTENT,
    related: ['aprende-teoria-musical-jugando', 'como-leer-partituras', 'que-es-el-pentagrama', 'guia'],
    status: 'publicado',
  },
  {
    id: 'aprende-teoria-musical-jugando',
    slug: 'aprende-teoria-musical-jugando',
    title: 'Aprender teoría musical jugando: descubre una forma divertida de aprender música con Cadencia',
    excerpt: 'Descubre cómo practicar lectura musical, oído y pentagrama con juegos educativos, niveles progresivos y una rutina que puedes mantener.',
    category: 'Fundamentos',
    coverImage: '/cadencia_og_1200x630.jpg',
    coverAlt: 'Cadencia, teoría musical gratis y gamificada',
    publishedAt: '2026-12-06',
    readingTime: '16 min de lectura',
    content: MAIN_ARTICLE,
    related: ['como-leer-partituras', 'como-entrenar-el-oido-musical', 'que-es-el-pentagrama', 'guia'],
    status: 'publicado',
  },
  {
    id: 'como-leer-partituras',
    slug: 'como-leer-partituras',
    title: 'Cómo leer partituras desde cero: guía práctica para principiantes',
    excerpt: 'Aprende a reconocer las líneas, los espacios, la clave de Sol y las notas musicales con una práctica progresiva.',
    category: 'Lectura musical',
    coverImage: ARTICLE_IMAGES[1].src,
    coverAlt: ARTICLE_IMAGES[1].alt,
    publishedAt: '2026-12-06',
    readingTime: '8 min de lectura',
    content: `# Cómo leer partituras desde cero: guía práctica para principiantes

Leer una partitura consiste en convertir símbolos escritos en decisiones musicales. Para comenzar no necesitas memorizar todo: basta con entender el pentagrama, reconocer la clave y practicar las notas poco a poco.

## El pentagrama y sus referencias

El pentagrama tiene cinco líneas y cuatro espacios. En clave de Sol, las líneas se leen de abajo hacia arriba como **Mi, Sol, Si, Re, Fa** y los espacios como **Fa, La, Do, Mi**.

Una forma eficaz de aprender es elegir una nota de referencia, localizarla y contar los pasos hacia arriba o hacia abajo. Con la repetición, dejarás de contar y empezarás a reconocer las posiciones de forma directa.

## Un método de práctica sencillo

- Comienza con notas en líneas y espacios conocidos.
- Di el nombre de la nota antes de mirar las opciones.
- Comprueba tu respuesta y vuelve a intentar los errores.
- Añade líneas adicionales y alteraciones cuando las notas naturales sean familiares.

## Practica con Cadencia

El modo **Lectura de Partitura** presenta ejercicios adaptativos para que empieces con posiciones sencillas y avances hacia notas más variadas. [Comienza a practicar lectura musical](https://cadencia-online.netlify.app/).
`,
    related: ['aprende-teoria-musical-jugando', 'reconocer-notas-musicales', 'que-es-el-pentagrama', 'guia'],
    status: 'publicado',
  },
  {
    id: 'como-entrenar-el-oido-musical',
    slug: 'como-entrenar-el-oido-musical',
    title: 'Cómo entrenar el oído musical con ejercicios sencillos',
    excerpt: 'Mejora tu capacidad para distinguir alturas, direcciones, intervalos y acordes mediante escucha atenta y práctica constante.',
    category: 'Entrenamiento auditivo',
    coverImage: ARTICLE_IMAGES[2].src,
    coverAlt: ARTICLE_IMAGES[2].alt,
    publishedAt: '2026-12-06',
    readingTime: '7 min de lectura',
    content: `# Cómo entrenar el oído musical con ejercicios sencillos

El oído musical no es una habilidad reservada para unas pocas personas. Se desarrolla cuando prestamos atención, comparamos sonidos y repetimos ejercicios que nos ayudan a reconocer diferencias pequeñas.

## Escucha antes de responder

Cuando escuches una nota, evita responder de inmediato. Pregúntate si el sonido es más agudo o más grave que tu referencia, si la melodía sube o baja y qué distancia parece haber entre las notas.

## Tres ejercicios para empezar

1. Canta una nota de referencia y compárala con la nota reproducida.
2. Escucha dos notas y describe su dirección: subió o bajó.
3. Compara intervalos pequeños y amplios antes de intentar recordar sus nombres.

La práctica debe ser breve y frecuente. Cinco minutos de escucha concentrada pueden ser más útiles que una sesión larga con distracciones.

## Entrenamiento auditivo en Cadencia

El modo **Entrenamiento Auditivo** propone notas, direcciones, intervalos y acordes según tu progreso. [Entrena tu oído musical en Cadencia](https://cadencia-online.netlify.app/).
`,
    related: ['aprende-teoria-musical-jugando', 'reconocer-notas-musicales', 'guia'],
    status: 'publicado',
  },
  {
    id: 'reconocer-notas-musicales',
    slug: 'reconocer-notas-musicales',
    title: 'Cómo reconocer notas musicales en el pentagrama',
    excerpt: 'Utiliza líneas de referencia, memoria visual y pequeños patrones para identificar Do, Re, Mi, Fa, Sol, La y Si.',
    category: 'Notas musicales',
    coverImage: ARTICLE_IMAGES[3].src,
    coverAlt: ARTICLE_IMAGES[3].alt,
    publishedAt: '2026-12-06',
    readingTime: '6 min de lectura',
    content: `# Cómo reconocer notas musicales en el pentagrama

Reconocer una nota significa relacionar su posición con su nombre y, con el tiempo, con el sonido que produce. La clave no está en memorizar una imagen aislada, sino en construir referencias.

## Memoriza líneas y espacios

En clave de Sol, recuerda las líneas **Mi, Sol, Si, Re, Fa** y los espacios **Fa, La, Do, Mi**. Las frases pueden ayudarte al principio, pero la práctica visual hará que el reconocimiento sea automático.

## Cuenta por grados conjuntos

Si no reconoces una nota inmediatamente, busca la posición más cercana que sí conozcas y cuenta siguiendo el orden Do, Re, Mi, Fa, Sol, La, Si. Este método también funciona para las líneas adicionales.

## No olvides las alteraciones

El sostenido **♯** sube una nota medio tono, el bemol **♭** la baja y el becuadro **♮** devuelve la nota a su estado natural. En niveles superiores, el símbolo forma parte de la respuesta.

[Practica el reconocimiento de notas con Cadencia](https://cadencia-online.netlify.app/).
`,
    related: ['como-leer-partituras', 'que-es-el-pentagrama', 'aprende-teoria-musical-jugando', 'guia'],
    status: 'publicado',
  },
  {
    id: 'que-es-el-pentagrama',
    slug: 'que-es-el-pentagrama',
    title: 'Qué es el pentagrama y cómo se utiliza en música',
    excerpt: 'Comprende las cinco líneas, los cuatro espacios, las claves y la relación entre la escritura musical y el sonido.',
    category: 'Fundamentos',
    coverImage: ARTICLE_IMAGES[4].src,
    coverAlt: ARTICLE_IMAGES[4].alt,
    publishedAt: '2026-12-06',
    readingTime: '6 min de lectura',
    content: `# Qué es el pentagrama y cómo se utiliza en música

El pentagrama es el sistema de cinco líneas y cuatro espacios donde escribimos gran parte de la música. La posición vertical de una nota indica su altura, mientras que otros símbolos informan sobre duración, expresión y forma de interpretar.

## Líneas, espacios y claves

Las líneas y los espacios no tienen un nombre fijo por sí mismos: la clave musical determina cómo debemos leerlos. La clave de Sol coloca la nota Sol en la segunda línea y es una de las primeras referencias para quienes comienzan a leer música.

## Más allá de las cinco líneas

Cuando una nota es demasiado grave o aguda, se utilizan líneas adicionales. Las alteraciones modifican la altura en semitonos y los silencios indican que debemos dejar de tocar durante una duración concreta.

## Cómo estudiarlo sin frustración

Comienza con una zona pequeña del pentagrama, practica unos minutos y amplía el registro cuando reconozcas las notas con seguridad. Alternar explicación, lectura y escucha ayuda a convertir los símbolos en música.

[Explora la guía de teoría y practica con los juegos de Cadencia](https://cadencia-online.netlify.app/).
`,
    related: ['como-leer-partituras', 'reconocer-notas-musicales', 'aprende-teoria-musical-jugando'],
    status: 'publicado',
  },
];

const ADMIN_STORAGE_KEY = 'mt_seo_articles';

export function loadAdminArticles(): SeoArticle[] {
  try {
    const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (!raw) return SEO_ARTICLES;
    const stored = JSON.parse(raw) as SeoArticle[];
    if (!Array.isArray(stored)) return SEO_ARTICLES;
    const storedIds = new Set(stored.map((article) => article.id));
    const missing = SEO_ARTICLES.filter((article) => !storedIds.has(article.id));
    return [...stored, ...missing];
  } catch {
    return SEO_ARTICLES;
  }
}

export function saveAdminArticles(list: SeoArticle[]): void {
  localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(list));
}

export function getPublishedArticles(): SeoArticle[] {
  return loadAdminArticles().filter((article) => article.status !== 'borrador');
}

export function getArticleBySlug(slug: string): SeoArticle | undefined {
  return getPublishedArticles().find((article) => article.slug === slug);
}

export function createDraftArticle(): SeoArticle {
  return {
    id: `borrador-${Date.now()}`,
    slug: '',
    title: '',
    excerpt: '',
    category: 'Fundamentos',
    coverImage: '/cadencia_og_1200x630.jpg',
    coverAlt: '',
    publishedAt: new Date().toISOString().slice(0, 10),
    readingTime: '5 min de lectura',
    content: '# Título del artículo\n\nEscribe aquí el contenido del artículo.',
    related: [],
    status: 'borrador',
  };
}
