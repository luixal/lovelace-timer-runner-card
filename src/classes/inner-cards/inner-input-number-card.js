export const createInputNumberCardConfig = (inputNumberEntity, options = {}) => {
  return {
    type: 'custom:mushroom-number-card',
    entity: inputNumberEntity,
    name: options.name,
    icon: options.icon,
    icon_color: options.icon_color,
    icon_type: options.icon_type,
    layout: options.layout || 'horizontal',
    display_mode: options.display_mode || 'buttons',
    fill_container: options.fill_container,
    primary_info: options.primary_info || 'name',
    secondary_info: options.secondary_info || 'none',
    // actions:
    tap_action: options.tap_action,
    hold_action: options.hold_action,
    double_tap_action: options.double_tap_action
  };
};