export const createIndeterminateCardConfig = (entity) => {
  return {
    "type": "custom:mushroom-template-card",
    "icon": "mdi:pool",
    "features_position": "bottom",
    entity,
    "primary": "Activo",
    "secondary": "Dispositivo funcionando sin temporizador",
    "color": "green",
    "icon_tap_action": {
      "action": "more-info"
    },
    "card_mod": {
      "style": "ha-card {\n  background: #1c331e;\n  padding: 0px !important;\n}\n"
    },
    "grid_options": {
      "columns": "full"
    }
  }
}