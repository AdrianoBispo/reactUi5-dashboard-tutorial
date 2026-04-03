/// <reference types="cypress" />

import App from './App';

declare global {
  namespace Cypress {
    interface Chainable {
      mount: typeof import('cypress/react').mount;
    }
  }
}

describe('Component tests', () => {
  it('renders the application shell', () => {
    cy.mount(<App />);

    cy.get('[ui5-shellbar]').should('be.visible');
    cy.contains('Line Chart').should('be.visible');
  });

  it('navigates to detail and returns to home from shell logo click', () => {
    cy.mount(<App />);

    cy.get('ui5-card-header').eq(1).scrollIntoView().click();
    cy.contains('Detail Page').should('be.visible');

    cy.get('ui5-shellbar').shadow().find('.ui5-shellbar-logo').click();
    cy.contains('Line Chart').should('be.visible');
  });
});
