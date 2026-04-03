/// <reference types="cypress" />

import { Detail } from './Detail';

describe('Detail page', () => {
  it('renders the page title', () => {
    cy.mount(<Detail />);

    cy.contains('Detail Page').should('be.visible');
  });
});