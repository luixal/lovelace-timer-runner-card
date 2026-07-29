export const createTimerBarCardConfig = (timerEntity) => {
  return {
    "type": "custom:timer-bar-card",
    "entity": timerEntity,
    "name": "Device running...",
    "icon": "mdi:ev-station",
    "text_width": "5em",
    "mushroom": {
      "color": "green"
    },
    "tap_action": {
      "action": "call-service",
      "service": "timer.finish",
      "data": {
        "entity_id": timerEntity
      }
    },
    "grid_options": {
      "rows": "auto",
      "columns": "full"
    }
  }
};