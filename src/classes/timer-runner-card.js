import { LitElement, html, css } from "https://cdn.jsdelivr.net/npm/lit@3.3.3/+esm";
import {configSchema} from "./timer-runner-card-editor-schema.js";
import {createInputNumberCardConfig} from "./inner-cards/inner-input-number-card.js";
import {createTimerBarCardConfig} from "./inner-cards/inner-timer-bar-card.js";
import {createIndeterminateCardConfig} from "./inner-cards/inner-indeterminate-card.js";
import {createErrorCardConfig} from "./inner-cards/inner-error-card.js";

export class TimerRunnerCard extends LitElement {
  
  // reactive properties for LitElement:
  static get properties() {
    return {
      _hass: { type: Object },
      _config: { type: Object },
      _state: { type: String },
    };
  }

  // card editor form:
  static getConfigForm() {
    return {
      schema: configSchema
    };
  }

  constructor() {
    super();
    // keep reference for inner card
    this._cardElement = null;
  }

  // Return current card state based on the main entity, timer and input_number entity.
  // possible states: "active", "idle", "indeterminate", "unavailable".
  getCurrentState() {
    // active state:
    // timer is running and main entity is ON
    if (this._hass.states[this._config?.timer_entity]?.state === 'active' && this._hass.states[this._config?.entity]?.state === 'on') {
      return 'active';
    }
    // idle state:
    // timer is stopped and main entity is OFF
    if (this._hass.states[this._config?.timer_entity]?.state === 'idle' && this._hass.states[this._config?.entity]?.state === 'off') {
      return 'idle';
    }
    // indeterminate state:
    // timer is stopped but main entity is ON
    if (this._hass.states[this._config?.timer_entity]?.state === 'idle' && this._hass.states[this._config?.entity]?.state === 'on') {
      return 'indeterminate';
    }
    // unavailable state:
    // main entity is unavailable:
    if (!this._hass.states[this._config?.entity]) {
      return 'unavailable';
    }
    return 'idle';
  }

  
  set hass(hass) {
    console.info("Hass state updated:");
    console.info(hass.entities);

    // set state to ACTIVE if timer is active:
    this._state = hass.states[this._config?.timer_entity].state;

    this._hass = hass;
    // passing hass to inner card if already created:
    if (this._cardElement) this._cardElement.hass = hass;

    // force LitElement to re-render and show the inner card:
    this._createInnerCard();
  }

  
  setConfig(config) {
    // error handling for missing configuration:
    if (!config) throw new Error("Por favor, define tu configuración.");
    if (!config.input_number_entity) throw new Error("Por favor, define 'input_number_entity' en tu configuración.");

    console.info(config);

    // store configuration and create inner card:
    this._config = config;
    this._createInnerCard();
  }


  // Returns inner card config according to current state:
  getInnerCardConfig() {
    const state = this.getCurrentState();
    switch (state) {
      case 'active':
        return createTimerBarCardConfig(this._config.timer_entity);
      case 'idle':
        return createInputNumberCardConfig(this._config.input_number_entity, this._config.input_number_card_options);
      case 'indeterminate':
        return createIndeterminateCardConfig(this._config.entity);
      case 'unavailable':
        return createErrorCardConfig(this._config.entity);
      default:
        return createInputNumberCardConfig(this._config.input_number_entity, this._config.input_number_card_options);
    }
    // if state is ACTIVE, return timer bar card config:
    if (this._state == 'active') return createTimerBarCardConfig(this._config.timer_entity);
    // otherwise return input number card config:
    return createInputNumberCardConfig(this._config.input_number_entity, this._config.input_number_card_options);
  }


  // creates inner card and updates card:
  async _createInnerCard() {

    // waiting for card helpers to be available (in case of async loading):
    if (!window.loadCardHelpers) return;
    const helpers = await window.loadCardHelpers();

    const cardConfig = this.getInnerCardConfig();
    
    // create card element with inner card configuration:
    this._cardElement = helpers.createCardElement(cardConfig);
    
    // pass current hass state:
    if (this._hass) this._cardElement.hass = this._hass;

    // force LitElement to re-render and show the inner card:
    this.requestUpdate();
  }

  
  render() {
    if (!this._config || !this._hass) {
      return html`<div>Cargando...</div>`;
    }

    return html`
      <ha-card>
        <div class="card-header">Timer Runner Card (<strong>${this._state}</strong>)</div>
        <ul>
          <li>${this._config.entity}: ${this._hass?.states?.[this._config.entity]?.state}</li>
          <li>${this._config.timer_entity}: ${this._hass?.states?.[this._config.timer_entity]?.state}</li>
          <li>${this._config.input_number_entity}: ${this._hass?.states?.[this._config.input_number_entity]?.state}</li>
        </ul>
        <div class="card-content">
          <!-- Aquí inyectamos directamente el nodo DOM de la tarjeta creada -->
          ${this._cardElement}
        </div>
      </ha-card>
    `;
  }

  
  static get styles() {
    return css`
      ha-card {
        padding: 16px;
      }
      .card-header {
        font-size: 18px;
        font-weight: bold;
        margin-bottom: 12px;
        color: var(--primary-text-color);
      }
      .card-content {
        padding: 0;
      }
    `;
  }
}
