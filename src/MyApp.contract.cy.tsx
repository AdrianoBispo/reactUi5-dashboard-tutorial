/// <reference types="cypress" />

import { MyApp } from './MyApp';
import { mountWithRouter } from '../cypress/support/mountWithRouter';

describe('MyApp route contracts', () => {
  it('renders shell and home layout on /home', () => {
    mountWithRouter(<MyApp />, ['/home']);

    cy.get('[ui5-shellbar]').should('be.visible');
    cy.get('ui5-card-header').should('have.length', 3);
    cy.contains('Line Chart').should('be.visible');
    cy.contains('My custom Text Element').should('be.visible');
  });

  it('renders shell and detail content on /detail', () => {
    mountWithRouter(<MyApp />, ['/detail']);

    cy.get('[ui5-shellbar]').should('be.visible');
    cy.contains('Detail Page').should('be.visible');
  });

  it('redirects unknown routes to /home', () => {
    mountWithRouter(<MyApp />, ['/unknown-route']);

    cy.contains('Line Chart').should('be.visible');
    cy.get('ui5-card-header').should('have.length', 3);
  });
});