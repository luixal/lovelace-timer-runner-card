export const createErrorCardConfig = (entity) => {
  return {
    "type": "custom:mushroom-template-card",
    "secondary": "Control de piscina no disponible",
    "icon": "mdi:pool",
    "features_position": "bottom",
    entity,
    "primary": "ERROR",
    "color": "red",
    "icon_tap_action": {
      "action": "more-info"
    },
    "card_mod": {
      "style": "ha-card {\n  background: #432229;\n  padding: 0px !important;\n}\n"
    },
    "grid_options": {
      "columns": "full"
    }
  }
}