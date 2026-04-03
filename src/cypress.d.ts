/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      mount: typeof import('cypress/react').mount;
      injectAxe: () => Chainable<void>;
      checkA11y: (
        context?: string | Node | NodeList | JQuery,
        options?: Record<string, unknown>,
      ) => Chainable<void>;
    }
  }
}

export {};