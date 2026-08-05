/**
 * Datos del negocio. Todo lo de acá se edita una sola vez y se refleja en toda la web.
 * OJO: el WhatsApp es un número de ejemplo, cambiarlo antes de publicar.
 */

export const ESCUELA = {
  nombre: "Primera Marcha",
  rubro: "Escuela de Manejo",
  desde: 2011,
  calle: "Rosario de Santa Fe 1148",
  barrio: "B° General Paz",
  ciudad: "Córdoba Capital",
  provincia: "Córdoba",
  cp: "X5000",
  email: "hola@primeramarcha.com.ar",
  telVisible: "351 555-0147",
  telE164: "5493515550147",
  instagram: "https://instagram.com/primeramarcha.cba",
  horarios: [
    ["Lunes a viernes", "8:00 a 20:00"],
    ["Sábados", "9:00 a 14:00"],
    ["Domingos", "Cerrado"],
  ],
} as const;

/** Arma un link de WhatsApp con el mensaje ya escrito. */
export function wa(mensaje: string): string {
  return `https://wa.me/${ESCUELA.telE164}?text=${encodeURIComponent(mensaje)}`;
}

export const WA_GENERAL = wa(
  "Hola! Vi la página y quiero consultar por las clases de manejo.",
);

export const COMBOS = [
  {
    id: "primera-vez",
    nombre: "Primera Vez",
    para: "Nunca te sentaste al volante",
    clases: "6 clases de 1 hora",
    precio: 258000,
    cuotas: 86000,
    destacado: false,
    incluye: [
      "6 clases individuales de 60 min",
      "Auto con doble comando y seguro de escuela",
      "Arranque en zona sin tránsito (Parque Sarmiento)",
      "Punto de encuentro a coordinar",
      "Apunte teórico digital",
    ],
    msg: "Hola! Quiero info del combo Primera Vez (6 clases).",
  },
  {
    id: "licencia-b1",
    nombre: "Licencia B1",
    para: "Querés rendir y llevarte el carnet",
    clases: "10 clases de 1 hora",
    precio: 390000,
    cuotas: 130000,
    destacado: true,
    incluye: [
      "10 clases individuales de 60 min",
      "Curso teórico online con simulacros del examen",
      "Práctica de estacionamiento en el microcentro",
      "Simulacro completo del circuito de examen",
      "Te guiamos con el turno y los papeles",
    ],
    msg: "Hola! Quiero info del combo Licencia B1 (10 clases).",
  },
  {
    id: "todo-listo",
    nombre: "Todo Listo",
    para: "No querés pensar en nada más",
    clases: "14 clases de 1 hora",
    precio: 560000,
    cuotas: 186670,
    destacado: false,
    incluye: [
      "14 clases individuales de 60 min",
      "Todo lo del combo Licencia B1",
      "Te prestamos el auto para rendir, con instructor",
      "Clase de repaso el día anterior al examen",
      "Si no aprobás, la clase de refuerzo va por nuestra cuenta",
    ],
    msg: "Hola! Quiero info del combo Todo Listo (14 clases).",
  },
  {
    id: "volve-a-manejar",
    nombre: "Volvé a Manejar",
    para: "Tenés licencia pero hace años que no manejás",
    clases: "4 clases de 1 hora",
    precio: 190000,
    cuotas: null,
    destacado: false,
    incluye: [
      "4 clases individuales de 60 min",
      "Plan armado según lo que te cuesta",
      "Avenidas, rotondas y Circunvalación",
      "Podés traer tu propio auto",
    ],
    msg: "Hola! Tengo licencia pero no manejo hace años, quiero info del combo Volvé a Manejar.",
  },
] as const;

export const EXTRAS = [
  ["Clase suelta de 1 hora", "$48.000"],
  ["Pack 2 clases previas al examen", "$92.000"],
  ["Auto + instructor para rendir el examen", "$120.000"],
  ["Curso teórico online (solo)", "$35.000"],
  ["Te pasamos a buscar por tu casa", "+ $7.000 por clase"],
  ["Auto con caja automática", "+ $6.000 por clase"],
] as const;

export const FAQS = [
  {
    q: "¿Necesito tener el carnet de aprendiz para tomar clases?",
    a: "No. Nuestros autos están habilitados como vehículos de escuela y llevan doble comando, así que el responsable legal durante la clase es el instructor. Vos solo traé el DNI.",
  },
  {
    q: "¿Cuántas clases voy a necesitar?",
    a: "Arrancando de cero, la mayoría rinde tranquilo con 8 a 12 clases. Si ya manejaste alguna vez o tenés experiencia en moto, con 4 a 6 suele alcanzar. Después de la primera clase te damos una estimación honesta: no te vendemos clases de más.",
  },
  {
    q: "¿Me prestan el auto para rendir el examen?",
    a: "Sí. Viene incluido en el combo Todo Listo o lo podés sumar aparte. Vas a rendir en el mismo auto en el que practicaste, que no es poca cosa: la mitad de los nervios se van ahí.",
  },
  {
    q: "¿Hacen el trámite de la licencia por mí?",
    a: "No somos gestoría, así que el trámite lo hacés vos. Lo que sí hacemos es acompañarte paso a paso: qué turno pedir, el libre deuda de multas, el certificado del CENAT, el psicofísico y el teórico. Te pasamos el checklist por WhatsApp y te sacamos las dudas.",
  },
  {
    q: "Tengo mucho miedo / ansiedad al volante. ¿Sirve igual?",
    a: "Es lo más común que escuchamos y no, no sos un caso perdido. Las primeras clases las hacemos en calles internas y zonas sin tránsito, a la hora que menos movimiento hay. Recién cuando estás cómoda o cómodo salimos a avenida. Nadie te va a apurar ni gritar.",
  },
  {
    q: "¿Tienen auto con caja automática?",
    a: "Sí, con un adicional por clase. Tené en cuenta un detalle: si rendís el examen en un auto automático, la licencia sale con esa restricción y después no podés manejar manual.",
  },
  {
    q: "¿Desde qué edad puedo empezar?",
    a: "Podés tomar clases desde los 17, con autorización firmada de tu mamá, papá o tutor. Para el trámite de la licencia rigen los requisitos y edades que fija la Municipalidad.",
  },
  {
    q: "¿Cómo se paga y se puede cancelar una clase?",
    a: "Efectivo o transferencia con 10% de descuento, o tarjeta en 3 cuotas sin interés. Las clases se pueden reprogramar avisando con 12 horas de anticipación; si avisás sobre la hora, la clase se computa.",
  },
] as const;

export const TESTIMONIOS = [
  {
    texto:
      "Tengo 36 años y me daba una vergüenza bárbara no saber manejar. Empecé con Carla en calles internas de Villa Belgrano y a la cuarta clase ya estaba en avenida Colón. Rendí en noviembre y aprobé a la primera.",
    nombre: "Belén R.",
    barrio: "B° Cofico",
    combo: "Combo Licencia B1",
  },
  {
    texto:
      "Ya había hecho clases en otro lado y sentía que me hacían dar vueltas para venderme más horas. Acá me dijeron de una: 'con seis clases estás'. Fueron siete y listo. Me prestaron el auto para el examen y salió todo bien.",
    nombre: "Federico M.",
    barrio: "Alta Córdoba",
    combo: "Combo Todo Listo",
  },
  {
    texto:
      "Después de un choque en Circunvalación estuve tres años sin tocar un auto. Hicimos cuatro clases con Martín, la última entrando y saliendo de la Circunvalación en hora pico. Hoy vuelvo a manejar sola.",
    nombre: "Silvana P.",
    barrio: "Urca",
    combo: "Combo Volvé a Manejar",
  },
] as const;

export const ZONAS = [
  "General Paz",
  "Alta Córdoba",
  "Cofico",
  "Centro",
  "Nueva Córdoba",
  "Güemes",
  "Alberdi",
  "San Vicente",
  "Cerro de las Rosas",
  "Urca",
  "Villa Belgrano",
  "Jardín",
  "Ayacucho",
  "Villa Cabrera",
] as const;
