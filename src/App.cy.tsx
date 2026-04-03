/// <reference types="cypress" />

import App from './App';

describe('Component tests', () => {
  it('renders the application shell', () => {
    cy.mount(<App />);

    cy.get('[ui5-shellbar]').should('be.visible');
    cy.contains('Line Chart').should('be.visible');
  });
});
