import { getPrimaryInfoSchema, getSeciondaryInfoSchema, getIconSelectorSchema, getIconColorSelectorSchema, getLayoutSchema, getTapActionSchema, getHoldActionSchema, getDoubleTapActionSchema } from "./editor-utils.js";

export const getInnerInputNumberCardEditorSchema = () => {
  return [
    {
      name: "name",
      label: "Card title",
      selector: { text: {} }
    },
    {
      type: "grid",
      name: "",
      schema: [
        getIconSelectorSchema(),
        getIconColorSelectorSchema()
      ]
    },
    {
      name: "icon_type",
      label: "Icon type",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { value: "icon", label: "Icon" },
            { value: "entity-picture", label: "Entity picture" },
            { value: "none", label: "None" }
          ]
        }
      }
    },      
    {
      name: "display_mode",
      label: "Display mode",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { value: "auto", label: "Default (slider)" },
            { value: "slider", label: "Slider" },
            { value: "buttons", label: "Buttons" }
          ]
        }
      }
    },
    {
      type: "grid",
      name: "",
      schema: [
        getLayoutSchema(),
        {
          name: "fill_container",
          label: "Fill container",
          selector: { boolean: {} }
        }
      ]
    },
    {
      type: "grid",
      name: "",
      schema: [
        getPrimaryInfoSchema(),
        getSeciondaryInfoSchema()
      ]
    },
    // actions:
    getTapActionSchema(),
    getHoldActionSchema(),
    getDoubleTapActionSchema()
  ];
}