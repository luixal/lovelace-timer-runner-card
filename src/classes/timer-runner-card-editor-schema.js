import { getInnerInputNumberCardEditorSchema } from "./editor-utils/inner-input-number-card-editor-schema.js";

export const configSchema = [
  {
    name: "entity",
    label: "Main Entity",
    required: true,
    selector: { entity: {} }
  },
  {
    name: "input_number_entity",
    label: "Input Number Entity",
    selector: { entity: { domain: "input_number" } }
  },
  {
    name: "timer_entity",
    label: "Timer Entity",
    selector: { entity: { domain: "timer" } }
  },
  {
    type: "expandable",
    name: "input_number_card_options",
    title: "Input Number Card Options",
    flatten: false,
    schema: getInnerInputNumberCardEditorSchema()
  },
  {
    type: "expandable",
    name: "timer_Bar_card_options",
    title: "Timer Bar Card Options",
    schema: [
      {
        name: "show_seconds",
        label: "Show Seconds",
        selector: { boolean: {} }
      }
    ]
  },
  {
    type: "expandable",
    name: "indeterminate_running_card_options",
    title: "Indeterminate Running Card Options",
    schema: [
      {
        name: "show_seconds",
        label: "Show Seconds",
        selector: { boolean: {} }
      }
    ]
  },
  {
    type: "expandable",
    name: "error_card_options",
    title: "Error Card Options",
    schema: [
      {
        name: "show_seconds",
        label: "Show Seconds",
        selector: { boolean: {} }
      }
    ]
  }
];