"use strict";

const COLORS = {
  blue: "#1769d2",
  green: "#278c50",
  yellow: "#d99b14",
  red: "#d94335",
  orange: "#eb6a20",
  purple: "#7650b5"
};

const SOLVE_ROUTE = ["Leer", "Dibujar", "Datos", "Fórmula", "Unidades", "Sustituir", "Comprobar"];

const FINAL_FORMULAS = {
  esfuerzo: { formula: "σ = F/A₀   y   ε = ΔL/L₀", target: "σ y ε" },
  curva: { formula: "E = Δσ/Δε", target: "E" },
  young: { formula: "F = σA₀", target: "F" },
  ductilidad: { formula: "%EL = ((Lᶠ−L₀)/L₀)×100   y   %RA = ((A₀−Aᶠ)/A₀)×100", target: "%EL y %RA" },
  reales: { formula: "σᵀ = F/Aᵢ   y   εᵀ = ln(L/L₀)", target: "σᵀ y εᵀ" },
  flexion: { formula: "σᶠ = 3FL/(2bd²)   y   Eᶠ = FL³/(4bd³δ)", target: "σᶠ y Eᶠ" }
};

const LESSONS = [
  {
    id: "esfuerzo",
    number: "01",
    title: "Esfuerzo y deformación",
    short: "Carga, área y alargamiento dejan de ser conceptos separados.",
    problem: "Una barra circular de aluminio recibe una fuerza de tensión de 20 kN. Su diámetro inicial es 12 mm, su longitud inicial es 100 mm y se alarga 0.50 mm. ¿Qué esfuerzo y qué deformación ingenieril experimenta?",
    analogy: "Piensa en un tacón y un tenis. Ambos pueden soportar el mismo peso, pero el tacón deja una marca mayor porque concentra la fuerza en un área pequeña. El esfuerzo funciona igual.",
    vocabulary: [
      ["Fuerza, F", "Es el jalón o empujón externo. Se mide en newtons (N)."],
      ["Área, A₀", "Es la superficie del corte que resiste la carga; imagina la huella de la barra."],
      ["Esfuerzo, σ", "Indica qué tan concentrada está la fuerza dentro del material."],
      ["Deformación, ε", "Es el cambio de tamaño comparado con el tamaño que había al inicio."]
    ],
    subtitle: "Verás por qué una misma fuerza puede ser segura o peligrosa según el área, y por qué deformación no significa milímetros.",
    color: COLORS.blue,
    image: "assets/tension-visual.png",
    alt: "Probeta metálica sometida a tensión y comparación con su forma original.",
    steps: [
      {
        label: "Idea física",
        title: "La fuerza tira; el material responde.",
        body: "Imagina que dos manos jalan una barra en sentidos opuestos. La carga externa es la <strong>fuerza F</strong>. Dentro del material aparece una respuesta distribuida llamada <strong>esfuerzo σ</strong>.",
        callout: ["No son lo mismo", "La fuerza se mide en N. El esfuerzo indica cuánta fuerza soporta cada unidad de área."],
        status: "Fuerza",
        caption: "Las flechas azules muestran fuerzas iguales y opuestas: eso es tensión axial.",
        zoom: "zoom-left",
        tags: [{ text: "Fuerza F", x: 12, y: 13, color: COLORS.blue }]
      },
      {
        label: "Dato geométrico",
        title: "El diámetro decide cuánta área resiste.",
        body: "La carga se reparte sobre la sección circular original. Con <strong>d = 12 mm</strong>, calculamos primero el área transversal, como si cortáramos la barra perpendicularmente.",
        formula: "A₀ = πd² / 4",
        formulaNote: "d es el diámetro completo. La división entre 4 ya convierte d² en r².",
        status: "Área inicial",
        caption: "El esfuerzo ingenieril usa el área antes de deformar la probeta.",
        focus: { x: 5, y: 31, w: 28, h: 40 },
        tags: [{ text: "d = 12 mm", x: 8, y: 68, color: COLORS.orange }]
      },
      {
        label: "Unidades compatibles",
        title: "N y mm² producen MPa directamente.",
        body: "La fuerza es <strong>20 kN = 20 000 N</strong>. Conviene conservar el diámetro en milímetros porque <strong>1 N/mm² = 1 MPa</strong>. Así evitamos conversiones innecesarias a metros.",
        calculation: "A₀ = π(12 mm)² / 4\nA₀ = 113.097 mm²",
        status: "Unidades",
        caption: "Antes de sustituir, cada magnitud debe pertenecer al mismo sistema de unidades.",
        tags: [{ text: "20 kN → 20 000 N", x: 36, y: 8, color: COLORS.blue }]
      },
      {
        label: "Fórmula elegida",
        title: "Esfuerzo = carga repartida entre área.",
        body: "Usamos esta expresión porque conocemos la carga axial y el área <em>original</em>. El subíndice cero recuerda que todavía no consideramos el adelgazamiento durante la prueba.",
        formula: "σ = F / A₀",
        formulaNote: "σ: esfuerzo normal · F: fuerza axial · A₀: área transversal inicial",
        status: "Esfuerzo",
        caption: "Si el área disminuye mientras la fuerza se mantiene, el esfuerzo aumenta.",
        zoom: "zoom-center",
        tags: [{ text: "La carga se reparte aquí", x: 42, y: 52, color: COLORS.blue }]
      },
      {
        label: "Sustitución",
        title: "Ahora cada símbolo recibe su dato.",
        body: "Sustituimos sin perder las unidades. El número del área se conserva con precisión y solo redondeamos al presentar el resultado.",
        calculation: "σ = 20 000 N / 113.097 mm²\nσ = 176.8388 N/mm²",
        result: "σ ≈ 176.84 MPa",
        status: "Cálculo",
        caption: "El resultado no es una fuerza: es intensidad de fuerza por unidad de área.",
        tags: [{ text: "176.84 MPa", x: 43, y: 42, color: COLORS.blue }]
      },
      {
        label: "Deformación",
        title: "Alargarse 1 mm no siempre significa lo mismo.",
        body: "Si la longitud inicial es <strong>L₀ = 100 mm</strong> y aumenta <strong>ΔL = 0.50 mm</strong>, comparamos el cambio con la longitud original. Esa razón es la <strong>deformación ingenieril ε</strong>.",
        formula: "ε = ΔL / L₀",
        calculation: "ε = 0.50 mm / 100 mm = 0.005\nε = 0.5 %",
        callout: ["Adimensional", "Los milímetros se cancelan. Para expresarla como porcentaje, multiplicamos por 100."],
        status: "Deformación",
        caption: "El naranja representa cambio de geometría: aumenta la longitud y disminuye el diámetro.",
        zoom: "zoom-right",
        tags: [{ text: "ΔL = 0.50 mm", x: 72, y: 65, color: COLORS.orange }]
      },
      {
        label: "Comprensión causal",
        title: "Observa qué cambia al reducir el diámetro.",
        body: "Mantén la fuerza en 20 kN y mueve el control. Un diámetro menor significa menos área para repartir la misma carga; por eso el esfuerzo crece rápidamente.",
        slider: { kind: "stress", label: "Diámetro de la barra", min: 6, max: 20, value: 12, step: 0.5, unit: "mm" },
        callout: ["Lectura física", "El diámetro aparece al cuadrado. Reducirlo a la mitad hace que el esfuerzo sea cuatro veces mayor."],
        status: "Explora",
        caption: "Este control cambia una causa física; no es un ejercicio ni requiere adivinar.",
        zoom: "zoom-center"
      }
    ]
  },
  {
    id: "curva",
    number: "02",
    title: "Curva esfuerzo–deformación",
    short: "Una gráfica cuenta toda la historia de una prueba de tensión.",
    problem: "Una probeta de aluminio de 0.505 in de diámetro y 2 in de longitud inicial fue ensayada con una tabla de carga y alargamiento. Convertiremos un punto, trazaremos la curva y obtendremos su módulo elástico.",
    analogy: "La curva es como la película completa de la probeta. Una fotografía aislada dice dónde está; la película muestra cuándo se estira, cuándo queda deformada y cuándo finalmente se rompe.",
    vocabulary: [
      ["Eje horizontal, ε", "Muestra cuánto se ha alargado en proporción a la longitud inicial."],
      ["Eje vertical, σ", "Muestra la intensidad de la carga por unidad de área."],
      ["Elástico", "Cambio reversible: al retirar la fuerza, recupera su forma."],
      ["Plástico", "Cambio permanente: al retirar la fuerza, ya no vuelve por completo."]
    ],
    subtitle: "Transformaremos carga y alargamiento en una curva y leeremos elasticidad, cedencia, resistencia máxima, encuellamiento y fractura.",
    color: COLORS.green,
    image: "assets/curva-visual.png",
    alt: "Secuencia de probetas y curva esfuerzo-deformación desde elasticidad hasta fractura.",
    steps: [
      {
        label: "Cómo leerla",
        title: "Cada punto es una fotografía de la prueba.",
        body: "El eje horizontal registra <strong>deformación ε</strong>; el vertical registra <strong>esfuerzo σ</strong>. A medida que avanzamos a la derecha, la probeta se alarga y cambia de forma.",
        status: "Vista general",
        caption: "La curva conecta lo que mide la máquina con lo que físicamente le ocurre a la probeta.",
        tags: [{ text: "σ: esfuerzo", x: 3, y: 58, color: COLORS.blue }, { text: "ε: deformación", x: 75, y: 89, color: COLORS.orange, right: true }]
      },
      {
        label: "Convertir la tabla",
        title: "La máquina entrega carga y cambio de longitud.",
        body: "En la fotografía original: <strong>d = 0.505 in</strong> y <strong>L₀ = 2 in</strong>. Para F = 1000 lb y ΔL = 0.001 in, convertimos ambas columnas antes de graficar.",
        formula: "σ = F/A₀   ·   ε = ΔL/L₀",
        calculation: "A₀ = π(0.505 in)²/4 = 0.2003 in²\nσ ≈ 1000/0.2003 = 4 993 psi\nε = 0.001/2 = 0.0005",
        status: "Un punto",
        caption: "Así nace el primer punto útil: aproximadamente (0.0005, 5000 psi).",
        focus: { x: 4, y: 54, w: 28, h: 40 }
      },
      {
        label: "Zona elástica",
        title: "Al principio, la curva es casi recta.",
        body: "En la <strong>zona elástica</strong>, al retirar la carga el material recupera su forma. La pendiente de este tramo es el módulo de Young: una medida de rigidez.",
        formula: "E = Δσ / Δε",
        calculation: "E = (35 000 − 5 000) psi / (0.0035 − 0.0005)\nE = 10 000 000 psi = 10 Mpsi",
        callout: ["Pendiente grande", "Una línea inicial más inclinada representa un material más rígido, no necesariamente más resistente."],
        status: "Elasticidad",
        caption: "El verde indica una respuesta reversible: al descargar, la probeta vuelve aproximadamente a su tamaño.",
        focus: { x: 2, y: 56, w: 30, h: 38 },
        tags: [{ text: "Zona elástica", x: 16, y: 70, color: COLORS.green }]
      },
      {
        label: "Cedencia",
        title: "Aquí comienza la deformación permanente.",
        body: "El <strong>esfuerzo de cedencia σᵧ</strong> marca el inicio práctico de la plasticidad. Si se retira la carga después de este punto, la probeta ya no recupera por completo su longitud.",
        callout: ["No es fractura", "Cedencia significa cambio permanente; la pieza todavía puede soportar más carga."],
        status: "Cedencia",
        caption: "El corto tramo amarillo es la transición entre respuesta reversible y deformación permanente.",
        focus: { x: 27, y: 53, w: 17, h: 29 },
        tags: [{ text: "Inicio de plasticidad", x: 30, y: 66, color: COLORS.yellow }]
      },
      {
        label: "Zona plástica",
        title: "La probeta cambia de forma para siempre.",
        body: "En esta región aumenta mucho la deformación. El material puede endurecerse mientras se estira, por eso el esfuerzo continúa elevándose hasta alcanzar la <strong>resistencia última</strong>.",
        status: "Plasticidad",
        caption: "El tramo naranja–rojo reúne deformación permanente y endurecimiento por deformación.",
        focus: { x: 38, y: 53, w: 36, h: 30 },
        tags: [{ text: "Resistencia máxima", x: 60, y: 57, color: COLORS.red }]
      },
      {
        label: "Encue­llamiento",
        title: "La deformación se concentra en una zona.",
        body: "Después de la carga máxima aparece un estrechamiento localizado llamado <strong>encuellamiento</strong>. La carga total puede bajar aunque el material en esa zona esté cada vez más solicitado.",
        callout: ["Por qué cae la curva", "La curva ingenieril aún divide entre A₀; no reconoce que el área instantánea del cuello está disminuyendo."],
        status: "Cuello",
        caption: "La cuarta probeta muestra el cuello; la línea gris ya no describe su área real.",
        focus: { x: 63, y: 6, w: 14, h: 50 },
        tags: [{ text: "Área local menor", x: 63, y: 38, color: COLORS.red }]
      },
      {
        label: "Fractura",
        title: "El final de la curva también informa.",
        body: "El último punto corresponde a la separación de la probeta. Una gran distancia horizontal antes de romperse indica un comportamiento dúctil; una distancia pequeña sugiere fragilidad.",
        result: "La curva es un mapa del comportamiento mecánico completo.",
        status: "Fractura",
        caption: "Forma, pendiente, máximo y punto final responden preguntas distintas sobre el material.",
        focus: { x: 82, y: 4, w: 16, h: 92 },
        tags: [{ text: "Fractura", x: 84, y: 47, color: COLORS.red }]
      }
    ]
  },
  {
    id: "young",
    number: "03",
    title: "Young y Poisson",
    short: "Al estirar una barra, crece a lo largo y se contrae a lo ancho.",
    problem: "Una barra circular tiene d₀ = 10 mm. Su diámetro disminuye 2.5×10⁻³ mm durante tensión. Si ν = 0.35 y E = 101 GPa, encontraremos la fuerza aplicada.",
    analogy: "Estira suavemente una liga: se hace más larga y al mismo tiempo más delgada. Un metal cambia muchísimo menos, pero la relación entre ambos cambios se describe con Poisson.",
    vocabulary: [
      ["Módulo de Young, E", "Es la rigidez: cuánto esfuerzo hace falta para producir cierta deformación elástica."],
      ["Poisson, ν", "Compara cuánto adelgaza la barra con cuánto se alarga."],
      ["Longitudinal", "Dirección en la que jalamos la barra."],
      ["Lateral", "Dirección transversal; aquí observamos el cambio de diámetro."]
    ],
    subtitle: "Seguiremos el cambio lateral hasta obtener deformación longitudinal, esfuerzo y fuerza, como en el ejemplo de tus apuntes.",
    color: COLORS.orange,
    image: "assets/tension-visual.png",
    alt: "Probetas que se alargan y adelgazan durante una prueba de tensión.",
    steps: [
      {
        label: "Dos direcciones",
        title: "La barra se alarga y también se adelgaza.",
        body: "Al tirar en dirección longitudinal, la mayoría de los metales se contraen lateralmente. El signo negativo de esa contracción importa: <strong>Δd &lt; 0</strong> durante tensión.",
        status: "Efecto lateral",
        caption: "La silueta gris permite comparar simultáneamente longitud y diámetro.",
        zoom: "zoom-right",
        tags: [{ text: "alarga", x: 82, y: 70, color: COLORS.orange }, { text: "adelgaza", x: 65, y: 48, color: COLORS.orange }]
      },
      {
        label: "Datos del ejemplo",
        title: "Empezamos por el cambio que sí conocemos.",
        body: "Tenemos <strong>d₀ = 10 mm</strong>, <strong>Δd = −2.5×10⁻³ mm</strong>, <strong>ν = 0.35</strong> y <strong>E = 101 GPa</strong>. La incógnita final es la fuerza de tensión.",
        callout: ["Ruta de solución", "Δd → ε lateral → ε longitudinal → σ → F. Cada resultado alimenta al siguiente paso."],
        status: "Datos",
        caption: "La ruta evita buscar una sola fórmula gigante y mantiene el significado físico.",
        tags: [{ text: "d₀ = 10 mm", x: 43, y: 49, color: COLORS.orange }]
      },
      {
        label: "Paso 1",
        title: "Convertimos cambio de diámetro en deformación.",
        body: "La deformación lateral compara el cambio con el diámetro original. Es negativa porque el diámetro disminuye.",
        formula: "ε lateral = Δd / d₀",
        calculation: "ε lateral = (−2.5×10⁻³ mm)/(10 mm)\nε lateral = −2.5×10⁻⁴",
        status: "ε lateral",
        caption: "La deformación es una razón; por eso no conserva unidades.",
        focus: { x: 38, y: 30, w: 25, h: 44 }
      },
      {
        label: "Paso 2",
        title: "Poisson conecta las dos deformaciones.",
        body: "La <strong>relación de Poisson ν</strong> mide cuánto se contrae lateralmente el material por cada unidad de alargamiento longitudinal.",
        formula: "ν = −ε lateral / ε longitudinal",
        calculation: "ε longitudinal = −ε lateral / ν\nε longitudinal = −(−2.5×10⁻⁴)/0.35\nε longitudinal = 7.143×10⁻⁴",
        callout: ["Revisión de signo", "En tensión, ε longitudinal debe ser positiva y ε lateral negativa. Si el diámetro aumenta, revisa el signo."],
        status: "Poisson",
        caption: "El signo menos de la fórmula describe direcciones opuestas de deformación.",
        zoom: "zoom-center"
      },
      {
        label: "Paso 3",
        title: "Young convierte deformación en esfuerzo.",
        body: "Si el comportamiento es elástico, la ley de Hooke relaciona linealmente esfuerzo y deformación. Convertimos <strong>101 GPa = 101 000 MPa</strong>.",
        formula: "σ = Eε",
        calculation: "σ = (101 000 MPa)(7.143×10⁻⁴)\nσ = 72.14 MPa",
        status: "Ley de Hooke",
        caption: "E es rigidez: a la misma deformación, un E mayor exige más esfuerzo.",
        tags: [{ text: "σ = 72.14 MPa", x: 39, y: 42, color: COLORS.blue }]
      },
      {
        label: "Paso 4",
        title: "El área convierte el esfuerzo en fuerza.",
        body: "Calculamos el área circular original y despejamos F de σ = F/A₀. Como MPa equivale a N/mm², las unidades encajan directamente.",
        formula: "σ = F/A₀   →   F = σA₀",
        formulaNote: "Primero calcula A₀. Después coloca A₀ y σ en el despeje de F.",
        calculation: "A₀ = π(10 mm)²/4 = 78.540 mm²\nF = σA₀ = (72.14 N/mm²)(78.540 mm²)",
        result: "F ≈ 5.67 kN",
        status: "Resultado",
        caption: "Una contracción diminuta del diámetro puede revelar la fuerza aplicada si conocemos ν y E.",
        zoom: "zoom-left"
      },
      {
        label: "Exploración guiada",
        title: "¿Qué hace Poisson con el diámetro final?",
        body: "Mueve la deformación longitudinal. El simulador aplica ε lateral = −νε longitudinal y dᶠ = d₀(1 + ε lateral). Observa que el diámetro siempre disminuye en tensión.",
        slider: { kind: "poisson", label: "Deformación longitudinal", min: 0, max: 0.02, value: 0.006, step: 0.001, unit: "" },
        status: "Explora",
        caption: "Se usa ν = 0.35 y d₀ = 10 mm; el resultado permanece físicamente coherente.",
        zoom: "zoom-right"
      }
    ]
  },
  {
    id: "ductilidad",
    number: "04",
    title: "Ductilidad",
    short: "Cuánto cambio permanente soporta un material antes de romperse.",
    problem: "Después de fracturarse, una probeta pasó de L₀ = 50 mm a Lᶠ = 65 mm; su área disminuyó de 100 mm² a 76.923 mm². Calcularemos dos medidas de ductilidad.",
    analogy: "Una goma de mascar puede estirarse mucho antes de separarse; una galleta se rompe con muy poco cambio visible. Esa capacidad de deformarse antes de fracturar es la idea intuitiva de ductilidad.",
    vocabulary: [
      ["Dúctil", "Material que admite bastante deformación plástica antes de romperse."],
      ["Frágil", "Material que rompe con poca deformación plástica previa."],
      ["Elongación", "Aumento total de la longitud calibrada."],
      ["Reducción de área", "Disminución de la sección en la zona donde aparece el cuello."]
    ],
    subtitle: "Mediremos ductilidad de dos maneras complementarias: aumento de longitud y reducción del área del cuello.",
    color: COLORS.red,
    image: "assets/curva-visual.png",
    alt: "Probetas metálicas que evolucionan hasta el encuellamiento y la fractura.",
    steps: [
      {
        label: "Concepto",
        title: "Dúctil significa que avisa antes de romperse.",
        body: "Un material <strong>dúctil</strong> puede sufrir bastante deformación plástica antes de fracturarse. El encuellamiento visible y un gran alargamiento son señales de esa capacidad.",
        status: "Ductilidad",
        caption: "La probeta cambia de longitud y de área antes de separarse.",
        focus: { x: 61, y: 4, w: 37, h: 52 }
      },
      {
        label: "Medida 1",
        title: "Porcentaje de elongación.",
        body: "Comparamos cuánto aumentó la longitud calibrada respecto a su valor inicial. Supongamos <strong>L₀ = 50 mm</strong> y <strong>Lᶠ = 65 mm</strong>.",
        formula: "% elongación = ((Lᶠ − L₀)/L₀) × 100",
        status: "Longitud",
        caption: "La longitud final se mide juntando cuidadosamente las dos mitades fracturadas.",
        focus: { x: 81, y: 4, w: 17, h: 52 }
      },
      {
        label: "Cálculo 1",
        title: "El alargamiento relativo se expresa en porcentaje.",
        calculation: "% elongación = ((65 − 50)/50) × 100\n% elongación = (15/50) × 100",
        result: "% elongación = 30 %",
        callout: ["Error frecuente", "0.30 es la razón; 30 % es el porcentaje. No olvides multiplicar por 100."],
        status: "30 %",
        caption: "La probeta terminó 30 % más larga que su longitud calibrada original.",
        tags: [{ text: "+30 % de longitud", x: 78, y: 35, color: COLORS.orange }]
      },
      {
        label: "Medida 2",
        title: "Porcentaje de reducción de área.",
        body: "El cuello registra la deformación local más intensa. Con <strong>A₀ = 100 mm²</strong> y <strong>Aᶠ = 76.923 mm²</strong>, calculamos la fracción de área perdida.",
        formula: "% reducción = ((A₀ − Aᶠ)/A₀) × 100",
        status: "Área",
        caption: "Aᶠ se mide en la sección mínima del cuello, no en una zona sin deformar.",
        focus: { x: 64, y: 8, w: 13, h: 44 },
        tags: [{ text: "sección mínima", x: 63, y: 35, color: COLORS.red }]
      },
      {
        label: "Cálculo 2",
        title: "La pérdida de área también cuantifica ductilidad.",
        calculation: "% reducción = ((100 − 76.923)/100) × 100\n% reducción = 23.077 %",
        result: "% reducción ≈ 23.08 %",
        status: "23.08 %",
        caption: "El cuello tiene aproximadamente 23 % menos área que la sección original.",
        zoom: "zoom-right"
      },
      {
        label: "Interpretación",
        title: "Las dos medidas cuentan historias distintas.",
        body: "La elongación resume el cambio a lo largo de toda la longitud calibrada. La reducción de área se concentra en la zona de fractura. Por eso dos materiales pueden tener porcentajes diferentes sin que exista contradicción.",
        callout: ["Idea para examen", "Si te dan longitudes, usa elongación. Si te dan diámetros o áreas antes y después, usa reducción de área."],
        status: "Comparación",
        caption: "Elegir la fórmula depende de qué cambio geométrico fue medido.",
        tags: [{ text: "global: longitud", x: 29, y: 20, color: COLORS.orange }, { text: "local: cuello", x: 66, y: 38, color: COLORS.red }]
      }
    ]
  },
  {
    id: "reales",
    number: "05",
    title: "Esfuerzo y deformación reales",
    short: "Durante el cuello, la geometría actual importa más que la inicial.",
    problem: "Una probeta soporta F = 30 kN. Comenzó con A₀ = 100 mm² y su área instantánea bajó a Aᵢ = 76.923 mm². Compararemos esfuerzo ingenieril, esfuerzo verdadero y deformación verdadera.",
    analogy: "Imagina la misma multitud saliendo por una puerta que se hace cada vez más angosta. Aunque el número de personas no cambie, la concentración en el paso aumenta. La carga se concentra igual cuando el área de la probeta disminuye.",
    vocabulary: [
      ["Ingenieril", "Usa como referencia la geometría que tenía la probeta antes de comenzar."],
      ["Verdadero o real", "Usa la geometría que existe en el instante que analizamos."],
      ["Área instantánea, Aᵢ", "Área actual, que puede ser mucho menor en el cuello."],
      ["ln", "Logaritmo natural; permite sumar correctamente pequeños incrementos de deformación."]
    ],
    subtitle: "Compararemos directamente las medidas ingenieriles con las reales para entender por qué una curva puede bajar sin que el material se debilite localmente.",
    color: COLORS.purple,
    image: "assets/tension-visual.png",
    alt: "Comparación del área original y el área reducida de una probeta bajo tensión.",
    steps: [
      {
        label: "La diferencia",
        title: "Ingenieril mira el inicio; real mira el instante.",
        body: "El esfuerzo ingenieril divide entre <strong>A₀</strong>, un área que permanece fija en el cálculo. El esfuerzo verdadero divide entre <strong>Aᵢ</strong>, el área instantánea que realmente está soportando la carga.",
        formula: "σ = F/A₀   ·   σᵀ = F/Aᵢ",
        status: "Dos áreas",
        caption: "La silueta gris representa A₀; el cuello metálico visible representa Aᵢ.",
        zoom: "zoom-right",
        tags: [{ text: "A₀: original", x: 78, y: 35, color: "#7e8995" }, { text: "Aᵢ: actual", x: 64, y: 51, color: COLORS.purple }]
      },
      {
        label: "Datos comparables",
        title: "Misma fuerza, dos lecturas del esfuerzo.",
        body: "Tomemos <strong>F = 30 kN</strong>, <strong>A₀ = 100 mm²</strong> y <strong>Aᵢ = 76.923 mm²</strong>. El área actual es menor debido al alargamiento y al encuellamiento.",
        callout: ["Predicción antes de calcular", "Como Aᵢ &lt; A₀, el esfuerzo verdadero debe ser mayor que el ingenieril."],
        status: "Datos",
        caption: "Hacer una predicción permite detectar errores de sustitución o potencias de diez.",
        tags: [{ text: "F = 30 kN", x: 68, y: 8, color: COLORS.blue }]
      },
      {
        label: "Cálculo ingenieril",
        title: "La referencia permanece fija.",
        calculation: "σ = 30 000 N / 100 mm²\nσ = 300 N/mm²",
        result: "σ = 300 MPa",
        status: "A₀ fija",
        caption: "Este valor es útil para diseño y para comparar ensayos normalizados.",
        focus: { x: 69, y: 24, w: 25, h: 56 }
      },
      {
        label: "Cálculo verdadero",
        title: "La referencia sigue al material.",
        calculation: "σᵀ = 30 000 N / 76.923 mm²\nσᵀ = 390.00 N/mm²",
        result: "σᵀ ≈ 390 MPa",
        status: "Aᵢ actual",
        caption: "El valor real es 30 % mayor porque la carga se concentra en menos área.",
        focus: { x: 64, y: 34, w: 15, h: 38 },
        tags: [{ text: "carga concentrada", x: 62, y: 53, color: COLORS.purple }]
      },
      {
        label: "Deformación real",
        title: "Los pequeños incrementos se acumulan con logaritmos.",
        body: "La deformación verdadera suma cambios pequeños respecto a la longitud que existe en cada instante. Para <strong>L = 65 mm</strong> y <strong>L₀ = 50 mm</strong> usamos el logaritmo natural.",
        formula: "εᵀ = ln(L/L₀)",
        calculation: "εᵀ = ln(65/50)\nεᵀ = ln(1.30) = 0.2624",
        status: "Logaritmo natural",
        caption: "No uses logaritmo base 10: en deformación verdadera se emplea ln.",
        zoom: "zoom-center"
      },
      {
        label: "Por conservación de volumen",
        title: "La misma deformación puede leerse en el área.",
        body: "Durante deformación plástica uniforme suele aproximarse el volumen como constante. Si L·A ≈ L₀·A₀, entonces el aumento de longitud corresponde a una reducción de área.",
        formula: "εᵀ = ln(A₀/Aᵢ)",
        calculation: "εᵀ = ln(100/76.923)\nεᵀ = ln(1.30) = 0.2624",
        callout: ["Coincidencia útil", "Ambas formas dan el mismo resultado porque los datos elegidos conservan aproximadamente el volumen."],
        status: "Longitud ↔ área",
        caption: "Al crecer la longitud, el área disminuye: son dos vistas de la misma deformación.",
        zoom: "zoom-right"
      }
    ]
  },
  {
    id: "flexion",
    number: "06",
    title: "Flexión en tres puntos",
    short: "Una carga central curva la probeta entre dos apoyos.",
    problem: "Una barra cerámica rectangular se fractura con F = 400 lbf. La separación entre apoyos es L = 4 in, b = 0.50 in, d = 0.25 in y la deflexión es δ = 0.037 in. Hallaremos resistencia y módulo de flexión.",
    analogy: "Apoya una regla sobre dos libros y presiona justo en el centro. La cara superior se comprime, la inferior se estira y el centro baja. Eso reproduce una prueba de flexión en tres puntos.",
    vocabulary: [
      ["Apoyos", "Los dos puntos inferiores que sostienen la probeta."],
      ["Luz, L", "Distancia entre los apoyos; no es la longitud total de la barra."],
      ["Deflexión, δ", "Cuánto desciende el centro respecto a su posición recta."],
      ["Espesor, d", "Dimensión vertical de la sección; su potencia domina la respuesta a flexión."]
    ],
    subtitle: "Identificaremos la separación entre apoyos, la orientación de la sección y el distinto papel de d² y d³.",
    color: COLORS.yellow,
    image: "assets/flexion-visual.png",
    alt: "Barra cerámica flexionada por una carga central entre dos apoyos.",
    steps: [
      {
        label: "Montaje",
        title: "Tres contactos dan nombre a la prueba.",
        body: "Dos apoyos sostienen la barra y un cabezal aplica la carga en el centro. La superficie inferior se estira; la superior se comprime. Los cerámicos suelen fracturarse desde la cara sometida a tensión.",
        status: "Tres puntos",
        caption: "La flecha azul es la carga; la curva del centro es la respuesta de la probeta.",
        tags: [{ text: "carga central F", x: 42, y: 12, color: COLORS.blue }, { text: "tensión abajo", x: 41, y: 60, color: COLORS.red }]
      },
      {
        label: "Geometría correcta",
        title: "L es la distancia entre apoyos.",
        body: "En el ejemplo: <strong>F = 400 lbf</strong>, <strong>L = 4 in</strong>, <strong>b = 0.50 in</strong>, <strong>d = 0.25 in</strong> y <strong>δ = 0.037 in</strong>. L no es la longitud total de la barra.",
        callout: ["Orientación", "b es el ancho de la probeta y d es el espesor en la dirección en que se flexiona."],
        status: "Datos",
        caption: "La línea azul inferior termina exactamente bajo los centros de los dos apoyos.",
        focus: { x: 17, y: 63, w: 67, h: 15 },
        tags: [{ text: "L = 4 in", x: 44, y: 72, color: COLORS.blue }]
      },
      {
        label: "Resistencia a flexión",
        title: "¿Qué esfuerzo alcanzó al fracturarse?",
        body: "Para una sección rectangular y carga central, el esfuerzo máximo en la cara exterior depende linealmente de F y L, e inversamente de b y del cuadrado del espesor.",
        formula: "σᶠ = 3FL / (2bd²)",
        formulaNote: "Se usa cuando F es la carga de fractura en una prueba de tres puntos.",
        status: "d²",
        caption: "El espesor está al cuadrado: confundirlo con d³ cambia mucho el resultado.",
        tags: [{ text: "d² controla el esfuerzo", x: 69, y: 48, color: COLORS.yellow }]
      },
      {
        label: "Cálculo de resistencia",
        title: "Sustituimos en un solo sistema de unidades.",
        calculation: "σᶠ = 3(400 lbf)(4 in) / [2(0.50 in)(0.25 in)²]\nσᶠ = 4 800 / 0.0625 lbf/in²",
        result: "σᶠ = 76 800 psi = 76.8 ksi",
        status: "Resistencia",
        caption: "El resultado es esfuerzo, por eso sus unidades son psi y no lbf.",
        focus: { x: 38, y: 34, w: 24, h: 30 }
      },
      {
        label: "Módulo de flexión",
        title: "La deflexión revela rigidez.",
        body: "El <strong>módulo de flexión Eᶠ</strong> usa la respuesta elástica carga–deflexión. Aquí aparece δ, el descenso del centro, y el espesor se eleva al cubo.",
        formula: "Eᶠ = FL³ / (4bd³δ)",
        callout: ["No confundir", "σᶠ describe resistencia a fractura; Eᶠ describe rigidez. Un material puede ser rígido sin ser especialmente resistente."],
        status: "d³ y δ",
        caption: "La flecha naranja mide δ desde la posición recta inicial hasta el centro curvado.",
        focus: { x: 44, y: 43, w: 13, h: 22 },
        tags: [{ text: "δ = 0.037 in", x: 53, y: 53, color: COLORS.orange }]
      },
      {
        label: "Cálculo de rigidez",
        title: "Las potencias explican la sensibilidad geométrica.",
        calculation: "Eᶠ = (400)(4³) / [4(0.50)(0.25³)(0.037)]\nEᶠ = 25 600 / 0.00115625 psi",
        result: "Eᶠ ≈ 22.14×10⁶ psi",
        status: "Módulo",
        caption: "Un pequeño error en d se amplifica porque el espesor está al cubo.",
        zoom: "zoom-center"
      },
      {
        label: "Comprensión causal",
        title: "Observa cuánto importa el espesor.",
        body: "Mantén F, L, b y δ constantes; cambia solo d. El módulo calculado cae con d³ porque una barra más gruesa debería deformarse mucho menos bajo la misma carga.",
        slider: { kind: "bending", label: "Espesor d", min: 0.18, max: 0.40, value: 0.25, step: 0.01, unit: "in" },
        status: "Explora",
        caption: "El control hace visible la potencia cúbica sin convertir la lección en examen.",
        zoom: "zoom-center"
      }
    ]
  }
];

const FORMULAS = [
  ["Densidad", "ρ = m / V", "Masa por unidad de volumen. Usa masa y volumen compatibles.", "No mezcles g/cm³ con kg/m³ sin convertir."],
  ["Volumen rectangular", "V = largo × ancho × espesor", "Volumen de una pieza prismática rectangular.", "Si trabajas en mm, el resultado es mm³, no cm³."],
  ["Área circular", "A = πd² / 4", "Sección de una barra redonda a partir del diámetro.", "No uses d como radio ni olvides dividir entre 4."],
  ["Área rectangular", "A = b × h", "Sección de ancho b y altura h.", "Identifica cuál dimensión está en la dirección de flexión."],
  ["Esfuerzo ingenieril", "σ = F / A₀", "Carga axial dividida entre el área inicial.", "Fuerza y esfuerzo no son la misma magnitud."],
  ["Deformación ingenieril", "ε = ΔL / L₀", "Cambio relativo de longitud; no tiene unidades.", "No uses ΔL solo ni olvides dividir entre L₀."],
  ["Ley de Hooke", "σ = Eε", "Relaciona esfuerzo y deformación en la zona elástica.", "No la uses más allá del comportamiento elástico."],
  ["Longitud final", "Lᶠ = L₀(1 + ε)", "Recupera la longitud después de una deformación conocida.", "ε debe escribirse como razón, no como 2 cuando significa 2 %."],
  ["Relación de Poisson", "ν = −ε lat / ε long", "Conecta contracción lateral y alargamiento longitudinal.", "En tensión, ε lateral normalmente es negativa."],
  ["Diámetro final", "dᶠ = d₀(1 + ε lat)", "Calcula el diámetro después de deformarse.", "En tensión, un diámetro final mayor suele indicar un error de signo."],
  ["Elongación", "%EL = ((Lᶠ−L₀)/L₀)×100", "Ductilidad medida mediante longitud.", "No olvides multiplicar la razón por 100."],
  ["Reducción de área", "%RA = ((A₀−Aᶠ)/A₀)×100", "Ductilidad localizada en la sección de fractura.", "Aᶠ debe ser el área mínima final."],
  ["Esfuerzo verdadero", "σᵀ = F / Aᵢ", "Usa el área instantánea que realmente soporta la carga.", "No sustituyas el área inicial cuando se pide esfuerzo real."],
  ["Deformación verdadera", "εᵀ = ln(L/L₀) = ln(A₀/Aᵢ)", "Acumula deformaciones incrementales; la forma por área supone volumen constante.", "Usa logaritmo natural, no base 10."],
  ["Resiliencia", "Uᵣ = σᵧ² / (2E)", "Energía elástica absorbida por unidad de volumen hasta cedencia.", "σᵧ y E deben usar unidades de esfuerzo compatibles."],
  ["Resistencia a flexión", "σᶠ = 3FL / (2bd²)", "Esfuerzo máximo en una prueba de tres puntos rectangular.", "L es la separación entre apoyos y d está al cuadrado."],
  ["Módulo de flexión", "Eᶠ = FL³ / (4bd³δ)", "Rigidez obtenida de carga y deflexión elástica.", "L y d están al cubo; revisa con cuidado las potencias."],
  ["Fuerza de fractura", "F = 2bd²σᶠ / (3L)", "Despeje de la resistencia a flexión para obtener carga.", "Conserva el mismo sistema de unidades en todas las dimensiones."]
];

const $ = (selector) => document.querySelector(selector);
const landing = $("#landing");
const topicMap = $("#topicMap");
const lessonShell = $("#lessonShell");
const topicGrid = $("#topicGrid");
const stationTrack = $("#stationTrack");
const stepContent = $("#stepContent");
const boardSvg = $("#boardSvg");
const boardCanvasWrap = $("#boardCanvasWrap");
const storageKey = "materialab-state-v2";

let appState = loadState();
let currentLessonIndex = 0;
let currentStep = 0;

function loadState() {
  try {
    return { visited: {}, theme: "light", ...JSON.parse(localStorage.getItem(storageKey) || "{}") };
  } catch {
    return { visited: {}, theme: "light" };
  }
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(appState));
  } catch {
    // El recorrido sigue funcionando aunque el navegador bloquee storage en file://.
  }
}

function replaceRoute(value) {
  try {
    history.replaceState(null, "", value);
  } catch {
    // Algunos navegadores restringen History API al abrir archivos locales.
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
}

function renderTopicMap() {
  topicGrid.innerHTML = LESSONS.map((lesson, index) => {
    const seen = Math.min(appState.visited[lesson.id] || 0, lesson.steps.length);
    const completion = Math.round((seen / lesson.steps.length) * 100);
    const state = completion === 100 ? "Completado" : completion ? "En progreso" : `${lesson.steps.length} pasos`;
    return `<button class="topic-card" type="button" data-open-lesson="${index}" style="--topic-color:${lesson.color};--completion:${completion}%">
      <span class="topic-number">${lesson.number}</span>
      <span class="topic-state">${state}</span>
      <h3>${lesson.title}</h3>
      <p>${lesson.short}</p>
    </button>`;
  }).join("");
}

function showHome() {
  lessonShell.hidden = true;
  landing.hidden = false;
  topicMap.hidden = false;
  renderTopicMap();
  replaceRoute(location.pathname);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openLesson(index, step = 0) {
  currentLessonIndex = Math.max(0, Math.min(index, LESSONS.length - 1));
  currentStep = Math.max(0, Math.min(step, LESSONS[currentLessonIndex].steps.length - 1));
  landing.hidden = true;
  topicMap.hidden = true;
  lessonShell.hidden = false;
  replaceRoute(`#${LESSONS[currentLessonIndex].id}`);
  renderLesson();
  scrollToWorkspace();
}

function renderStations() {
  const current = LESSONS[currentLessonIndex];
  stationTrack.innerHTML = LESSONS.map((lesson, index) => {
    const done = (appState.visited[lesson.id] || 0) >= lesson.steps.length;
    return `<button class="station-button${index === currentLessonIndex ? " active" : ""}${done ? " done" : ""}" type="button" data-station="${index}" title="${lesson.title}" aria-label="Tema ${index + 1}: ${lesson.title}" style="--topic-color:${lesson.color}">${index + 1}</button>`;
  }).join("");
  lessonShell.style.setProperty("--topic-color", current.color);
}

function renderLesson() {
  const lesson = LESSONS[currentLessonIndex];
  const step = lesson.steps[currentStep];
  const seen = Math.max(appState.visited[lesson.id] || 0, currentStep + 1);
  appState.visited[lesson.id] = seen;
  saveState();
  renderStations();

  $("#lessonKicker").textContent = `Estación ${lesson.number} · ${lesson.steps.length} pasos`;
  $("#lessonTitle").textContent = lesson.title;
  $("#lessonSubtitle").textContent = lesson.subtitle;
  $("#stepCounter").textContent = `Paso ${currentStep + 1} de ${lesson.steps.length}`;
  $("#stepProgress").style.width = `${((currentStep + 1) / lesson.steps.length) * 100}%`;
  $("#visualStatus").textContent = step.status || "Observa";
  $("#visitedCount").textContent = Object.keys(appState.visited).length;

  renderSolveRoute(lesson);
  renderFormulaBanner(lesson, step, currentStep);

  stepContent.innerHTML = buildExplanationHTML(step, lesson, currentStep);
  renderBoardSVG(lesson);
  renderStepDots(lesson);
  bindSlider(step);

  $("#prevButton").disabled = currentStep === 0;
  const isLastStep = currentStep === lesson.steps.length - 1;
  const isLastLesson = currentLessonIndex === LESSONS.length - 1;
  $("#nextButton").innerHTML = isLastStep
    ? (isLastLesson ? `Volver al mapa <span aria-hidden="true">↗</span>` : `Siguiente tema <span aria-hidden="true">→</span>`)
    : `Siguiente <span aria-hidden="true">→</span>`;
}

function renderSolveRoute(lesson) {
  const activePhase = getActivePhase(lesson.steps[currentStep], currentStep, lesson.steps.length);
  $("#solveRoute").innerHTML = SOLVE_ROUTE.map((phase, index) => `<span class="route-step${index === activePhase ? " active" : ""}${index < activePhase ? " done" : ""}"><b>${index < activePhase ? "✓" : index + 1}</b>${phase}</span>`).join("");
}

function getActivePhase(step, index, total) {
  const text = `${step.label} ${step.title}`.toLowerCase();
  if (/explora|interpret|fractura|comprensi[oó]n|comparaci[oó]n|resultado/.test(text)) return 6;
  if (/sustituci[oó]n|c[aá]lculo/.test(text)) return 5;
  if (/unidad/.test(text)) return 4;
  if (/f[oó]rmula|ley de hooke|poisson/.test(text)) return 3;
  if (/dato/.test(text)) return 2;
  return Math.round((index / Math.max(1, total - 1)) * (SOLVE_ROUTE.length - 1));
}

function findWorkingFormula(lesson, index) {
  for (let cursor = index; cursor >= 0; cursor -= 1) {
    if (lesson.steps[cursor].formula) return lesson.steps[cursor].formula;
  }
  return "";
}

function findDisplayFormula(lesson, index) {
  const step = lesson.steps[index];
  if (step.formula) return step.formula;
  if (step.calculation) {
    const previous = findWorkingFormula(lesson, index);
    if (previous) return previous;
  }
  for (let cursor = index + 1; cursor < lesson.steps.length; cursor += 1) {
    if (lesson.steps[cursor].formula) return lesson.steps[cursor].formula;
  }
  return findWorkingFormula(lesson, index);
}

function extractTarget(step, formula) {
  const usableResult = step.result && (step.result.includes("=") || step.result.includes("≈")) ? step.result : "";
  const source = step.calculation ? step.calculation.split("\n")[0] : (usableResult || formula);
  const separator = source.includes("≈") ? "≈" : "=";
  const target = source.split(separator)[0].trim();
  return target || formula.split("=")[0].trim() || "incógnita";
}

function highlightTarget(text, target) {
  if (!text || !target || !text.includes(target)) return text;
  return text.split(target).join(`<span class="chalk-target">${target}</span>`);
}

function renderFormulaBanner(lesson, step, index) {
  const helperFormula = findDisplayFormula(lesson, index);
  const currentTarget = extractTarget(step, helperFormula);
  const final = FINAL_FORMULAS[lesson.id];
  $("#boardFormulaBanner").innerHTML = `<div class="formula-final-row">
      <span><small>1 · Fórmula final del ejercicio</small><em>Esta ecuación entrega la respuesta que pide el problema.</em></span>
      <strong>${highlightTarget(final.formula, currentTarget)}</strong>
      <b class="final-target">Resultado final: ${final.target}</b>
    </div>
    <div class="formula-helper-row">
      <span><small>2 · Fórmula para el dato actual</small><em>Calculamos este dato y después lo colocamos arriba.</em></span>
      <strong>${highlightTarget(helperFormula, currentTarget)}</strong>
      <b class="current-target"><i aria-hidden="true"></i>${currentTarget} es el dato que calculamos ahora</b>
    </div>`;
}

function buildCoachText(step, index, workingFormula) {
  if (step.slider) return "Aquí no hay que adivinar nada. Mueve una sola cantidad y observa qué parte del resultado cambia.";
  if (index === 0) return "Todavía no calcules. Primero imagina qué le ocurre físicamente a la pieza y aprende el nombre de cada cantidad.";
  if (step.calculation && workingFormula) return "Haz solamente esto: toma los datos que ya conocemos, colócalos en el lugar de sus letras dentro de la fórmula y realiza la operación indicada.";
  if (step.formula) return "Busca esta fórmula en tu formulario. Encierra la letra de la incógnita y confirma que tenemos datos para las demás letras. Aún no hagas cuentas.";
  if (step.result) return "Encierra el número con sus unidades. Después pregúntate si el signo y el tamaño concuerdan con lo que vimos en el dibujo.";
  return "En este renglón solo identificamos información. No avances a las operaciones hasta saber qué representa cada dato.";
}

function buildVocabulary(lesson) {
  return `<div class="beginner-block">
    <small>Antes de usar letras</small>
    <p class="analogy"><strong>Analogía:</strong> ${lesson.analogy}</p>
    <div class="vocabulary-grid">${lesson.vocabulary.map(([term, meaning]) => `<div><strong>${term}</strong><span>${meaning}</span></div>`).join("")}</div>
  </div>`;
}

function targetMeaning(lesson, target) {
  const match = lesson.vocabulary.find(([term]) => term.includes(target) || target.includes(term.split(",")[0]));
  return match ? match[1] : "Es la cantidad que necesitamos obtener antes de continuar con la solución.";
}

function whyThisStep(step) {
  if (step.calculation) return "Porque la fórmula no puede resolverse solo con letras: debemos reemplazarlas por los valores numéricos que ya conocemos.";
  if (step.formula) return "Porque esta fórmula conecta la incógnita con los datos proporcionados en el enunciado.";
  if (step.slider) return "Porque cambiar una sola cantidad permite observar qué variable controla físicamente el resultado.";
  return "Porque comprender primero la situación evita escoger datos o signos incorrectos al comenzar las operaciones.";
}

function buildExplanationHTML(step, lesson, index) {
  const formula = findDisplayFormula(lesson, index);
  const target = extractTarget(step, formula);
  const nextStep = lesson.steps[index + 1];
  const caution = step.callout ? `<strong>${step.callout[0]}:</strong> ${step.callout[1]}` : (step.formulaNote || "Escribe siempre el número acompañado por sus unidades y revisa el signo.");
  return `<div class="current-line-heading"><span>${index + 1}</span><div><p class="step-label">${step.label}</p><h2>${step.title}</h2></div></div>
    <section class="teacher-note goal-note"><small>1 · ¿Qué estamos buscando?</small><strong>${target}</strong><p>${targetMeaning(lesson, target)}</p></section>
    <section class="teacher-note simple-note"><small>2 · En palabras simples</small><p>${index === 0 ? lesson.analogy : (step.body || step.title)}</p></section>
    <section class="teacher-note action-note"><small>3 · ¿Qué hicimos?</small><p>${buildCoachText(step, index, formula)}</p></section>
    <section class="teacher-note"><small>4 · ¿Por qué?</small><p>${whyThisStep(step)}</p></section>
    <section class="teacher-note next-note"><small>5 · ¿Qué sigue?</small><p>${nextStep ? `En el siguiente renglón: <strong>${nextStep.title}</strong>` : "La solución terminó. Ahora comprobamos unidades, signo y sentido físico."}</p></section>
    <section class="teacher-note caution-note"><small>6 · Cuidado en el examen</small><p>${caution}</p></section>
    <section class="remember-note"><small>Qué debes recordar</small><p>${step.caption || "Cada resultado intermedio se guarda y se utiliza en el siguiente renglón."}</p></section>
    ${step.slider ? buildSliderHTML(step.slider) : ""}`;
}

function boardLineHeight(step) {
  const calculationLines = step.calculation ? step.calculation.split("\n").length : 0;
  return 110 + (step.formula ? 52 : 0) + calculationLines * 38 + (step.result ? 46 : 0);
}

function buildBoardLine(step, lesson, index) {
  const workingFormula = findWorkingFormula(lesson, index);
  const showFormula = step.formula || (step.calculation ? workingFormula : "");
  const target = extractTarget(step, showFormula || findDisplayFormula(lesson, index));
  const displayedFormula = index === currentStep ? highlightTarget(showFormula, target) : showFormula;
  const displayedCalculation = step.calculation
    ? step.calculation.split("\n").map(line => index === currentStep ? highlightTarget(line, target) : line).join("<br>")
    : "";
  const displayedResult = index === currentStep ? highlightTarget(step.result || "", target) : (step.result || "");
  return `<section class="vector-line${index === currentStep ? " current" : ""}" data-vector-step="${index}">
    <span class="vector-number">${index + 1}</span>
    <div class="vector-line-copy">
      <small>${step.label}</small>
      <h3>${step.title}</h3>
      ${showFormula ? `<div class="vector-formula"><b>Fórmula:</b> ${displayedFormula}</div>` : ""}
      ${step.calculation ? `<div class="vector-calculation">${displayedCalculation}</div>` : ""}
      ${step.result ? `<div class="vector-result">${displayedResult}</div>` : ""}
    </div>
  </section>`;
}

function renderBoardSVG(lesson) {
  const visibleSteps = lesson.steps.slice(0, currentStep + 1);
  const contentHeight = visibleSteps.reduce((sum, step) => sum + boardLineHeight(step), 0);
  const isCompactBoard = window.matchMedia("(max-width: 680px)").matches;
  const minimumBoardHeight = isCompactBoard ? 920 : 660;
  let svgHeight = Math.max(minimumBoardHeight, 245 + contentHeight);
  const svgWidth = isCompactBoard ? 720 : 1000;
  const title = `Pizarrón con la solución del ejemplo de ${lesson.title}`;
  boardSvg.setAttribute("viewBox", `0 0 ${svgWidth} ${svgHeight}`);
  boardSvg.style.aspectRatio = `${svgWidth} / ${svgHeight}`;
  boardSvg.innerHTML = `
    <title id="boardSvgTitle">${escapeHTML(title)}</title>
    <desc id="boardSvgDesc">La solución se construye renglón por renglón. Actualmente se muestra el paso ${currentStep + 1} de ${lesson.steps.length}.</desc>
    <rect class="svg-board-bg" x="8" y="8" width="${svgWidth - 16}" height="${svgHeight - 16}" rx="18"></rect>
    <rect class="svg-board-inner" x="25" y="25" width="${svgWidth - 50}" height="${svgHeight - 50}" rx="10"></rect>
    <foreignObject x="48" y="42" width="${svgWidth - 96}" height="${svgHeight - 84}">
      <div xmlns="http://www.w3.org/1999/xhtml" class="board-vector-content">
        <header class="vector-heading"><span>Ejemplo resuelto · ${lesson.number}</span><h2>${lesson.title}</h2></header>
        <div class="vector-problem"><strong>Enunciado</strong><p>${lesson.problem}</p></div>
        <div class="vector-lines">${visibleSteps.map((visibleStep, index) => buildBoardLine(visibleStep, lesson, index)).join("")}</div>
      </div>
    </foreignObject>`;
  const measuredContent = boardSvg.querySelector(".board-vector-content").scrollHeight + 92;
  if (measuredContent > svgHeight) {
    svgHeight = measuredContent;
    boardSvg.setAttribute("viewBox", `0 0 ${svgWidth} ${svgHeight}`);
    boardSvg.style.aspectRatio = `${svgWidth} / ${svgHeight}`;
    boardSvg.querySelector(".svg-board-bg").setAttribute("height", svgHeight - 16);
    boardSvg.querySelector(".svg-board-inner").setAttribute("height", svgHeight - 50);
    boardSvg.querySelector("foreignObject").setAttribute("height", svgHeight - 84);
  }
  focusStepPanel();
  requestAnimationFrame(focusStepPanel);
}

function buildSliderHTML(slider) {
  return `<div class="slider-lab">
    <div class="slider-row"><label for="conceptSlider">${slider.label}</label><output id="sliderValue">${slider.value} ${slider.unit}</output></div>
    <input id="conceptSlider" type="range" min="${slider.min}" max="${slider.max}" step="${slider.step}" value="${slider.value}">
    <div class="slider-output" id="sliderOutput"></div>
  </div>`;
}

function renderStepDots(lesson) {
  const seen = appState.visited[lesson.id] || 0;
  $("#stepDots").innerHTML = lesson.steps.map((_, index) => `<button class="step-dot${index === currentStep ? " active" : ""}${index < seen ? " seen" : ""}" type="button" data-step="${index}" aria-label="Ir al paso ${index + 1}" aria-current="${index === currentStep ? "step" : "false"}"></button>`).join("");
}

function bindSlider(step) {
  if (!step.slider) return;
  const slider = $("#conceptSlider");
  const valueOutput = $("#sliderValue");
  const resultOutput = $("#sliderOutput");

  function update() {
    const value = Number(slider.value);
    valueOutput.textContent = `${Number(value.toFixed(3))} ${step.slider.unit}`;
    if (step.slider.kind === "stress") {
      const area = Math.PI * value * value / 4;
      const stress = 20000 / area;
      resultOutput.textContent = `A₀ = ${area.toFixed(2)} mm²  →  σ = ${stress.toFixed(2)} MPa`;
    }
    if (step.slider.kind === "poisson") {
      const lateral = -0.35 * value;
      const finalDiameter = 10 * (1 + lateral);
      resultOutput.textContent = `ε lateral = ${lateral.toFixed(5)}  →  dᶠ = ${finalDiameter.toFixed(3)} mm`;
    }
    if (step.slider.kind === "bending") {
      const modulus = (400 * Math.pow(4, 3)) / (4 * 0.5 * Math.pow(value, 3) * 0.037);
      resultOutput.textContent = `Eᶠ calculado = ${(modulus / 1e6).toFixed(2)} × 10⁶ psi`;
    }
  }
  slider.addEventListener("input", update);
  update();
}

function goNext() {
  const lesson = LESSONS[currentLessonIndex];
  if (currentStep < lesson.steps.length - 1) {
    currentStep += 1;
    renderLesson();
    focusStepPanel();
  } else if (currentLessonIndex < LESSONS.length - 1) {
    openLesson(currentLessonIndex + 1, 0);
  } else {
    showHome();
  }
}

function goPrevious() {
  if (currentStep > 0) {
    currentStep -= 1;
    renderLesson();
    focusStepPanel();
  }
}

function focusStepPanel() {
  const currentLine = boardSvg.querySelector(`[data-vector-step="${currentStep}"]`);
  if (!currentLine) return;
  const relativeTop = currentLine.getBoundingClientRect().top - boardCanvasWrap.getBoundingClientRect().top + boardCanvasWrap.scrollTop;
  boardCanvasWrap.scrollTo({ top: Math.max(0, relativeTop - 24), behavior: "instant" });
}

function scrollToWorkspace() {
  document.querySelector(".lesson-workspace").scrollIntoView({ behavior: "instant", block: "start" });
}

function renderFormulas() {
  $("#formulaGrid").innerHTML = FORMULAS.map(([title, formula, meaning, warning]) => `<article class="formula-card">
    <h3>${title}</h3><p class="formula">${formula}</p><p>${meaning}</p><p class="warning">Cuidado: ${warning}</p>
  </article>`).join("");
}

function setTheme(theme) {
  appState.theme = theme;
  document.documentElement.dataset.theme = theme;
  $("#themeButton").setAttribute("aria-label", theme === "dark" ? "Activar modo claro" : "Activar modo oscuro");
  saveState();
}

document.addEventListener("click", event => {
  const topic = event.target.closest("[data-open-lesson]");
  if (topic) openLesson(Number(topic.dataset.openLesson));

  const station = event.target.closest("[data-station]");
  if (station) openLesson(Number(station.dataset.station));

  const dot = event.target.closest("[data-step]");
  if (dot) {
    currentStep = Number(dot.dataset.step);
    renderLesson();
    focusStepPanel();
  }
});

$("#startButton").addEventListener("click", () => openLesson(0));
$("#homeButton").addEventListener("click", showHome);
$("#mapButton").addEventListener("click", showHome);
$("#nextButton").addEventListener("click", goNext);
$("#prevButton").addEventListener("click", goPrevious);
$("#restartLesson").addEventListener("click", () => openLesson(currentLessonIndex, 0));
$("#themeButton").addEventListener("click", () => setTheme(appState.theme === "dark" ? "light" : "dark"));

const formulaDialog = $("#formulaDialog");
$("#formulaButton").addEventListener("click", () => formulaDialog.showModal());
$("#closeFormula").addEventListener("click", () => formulaDialog.close());
formulaDialog.addEventListener("click", event => {
  const bounds = formulaDialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) formulaDialog.close();
});

document.addEventListener("keydown", event => {
  if (lessonShell.hidden || formulaDialog.open) return;
  if (event.key === "ArrowRight") goNext();
  if (event.key === "ArrowLeft") goPrevious();
});

renderTopicMap();
renderFormulas();
setTheme(appState.theme === "dark" ? "dark" : "light");

const requestedLesson = new URLSearchParams(location.search).get("lesson") || location.hash.replace("#", "");
const initialLesson = LESSONS.findIndex(lesson => lesson.id === requestedLesson);
const requestedStep = Number(new URLSearchParams(location.search).get("step") || 0);
if (initialLesson >= 0) openLesson(initialLesson, Number.isFinite(requestedStep) ? requestedStep : 0);
