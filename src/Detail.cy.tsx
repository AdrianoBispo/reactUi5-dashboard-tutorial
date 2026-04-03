/// <reference types="cypress" />

import { Detail } from './Detail';

describe('Detail page', () => {
  it('renders the page title', () => {
    cy.mount(<Detail />);

    cy.contains('Detail Page').should('be.visible');
  });

  it('runs accessibility scan and keeps critical/serious baseline stable', () => {
    cy.mount(<Detail />);

    cy.injectAxe();
    let violationsCount = 0;

    cy.checkA11y(
      undefined,
      {
        includedImpacts: ['critical', 'serious'],
      },
      (violations) => {
        violationsCount = violations.length;
      },
      true,
    );

    cy.then(() => {
      expect(violationsCount).to.be.at.most(1);
    });
  });
});