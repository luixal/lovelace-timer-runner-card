export const configSchema = [
  {
    name: "title",
    label: "Título de la Tarjeta",
    selector: { text: {} } // Selector de texto plano nativo de HA
  },
  {
    name: "entity",
    label: "Entidad Principal",
    required: true,
    selector: { entity: {} } // Desplegable inteligente con autocompletado de entidades
  },
  {
    name: "mostrar_icono",
    label: "Mostrar icono de la entidad",
    default: true,
    selector: { boolean: {} } // Switch / Interruptor ON/OFF
  },
  {
    name: "input_number_entity",
    label: "Entidad input_number",
    selector: { entity: { domain: "input_number" } } // Selecciona solo entidades input_number
  },
  {
    name: "timer_entity",
    label: "Entidad timer",
    selector: { entity: { domain: "timer" } } // Selecciona solo entidades timer
  }
];