import {TimerRunnerCard} from './classes/timer-runner-card.js';

// 7. Registrar el elemento personalizado en el navegador
customElements.define("timer-runner-card", TimerRunnerCard);

// addings cards to custom cards array:
window.customCards = window.customCards || [];
// add card:
window.customCards.push({
  type: "timer-runner-card",
  name: "Timer Runner Card",
  description: "This card adds a fancy way to monitor and control timers in Home Assistant."
});

console.info(
  `%c  TIMER RUNNER CARD %c Version 0.0.1 `,
  'color: black; font-weight: bold; background: lightblue',
  'color: white; font-weight: bold; background: dimgray',
);