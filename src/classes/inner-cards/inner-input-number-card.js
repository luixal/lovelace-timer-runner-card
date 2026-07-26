export const createInputNumberCardConfig = (inputNumberEntity) => {
  return {
    type: 'custom:mushroom-number-card',
    entity: inputNumberEntity,
    display_mode: 'buttons',
    layout: 'horizontal',
    fill_container: true
  }
};