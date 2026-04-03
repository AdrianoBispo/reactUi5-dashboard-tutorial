/// <reference types="cypress" />

import { Route, Routes } from 'react-router-dom';
import { Home } from './Home';
import { Detail } from './Detail';
import { mountWithRouter } from '../cypress/support/mountWithRouter';

describe('Home page', () => {
  it('renders the main dashboard sections', () => {
    mountWithRouter(<Home />);

    cy.get('ui5-card-header').should('have.length', 3);
    cy.contains('Line Chart').should('be.visible');
    cy.contains('My custom Text Element').should('be.visible');
  });

  it('switches between chart variants from the card header', () => {
    cy.clock();
    mountWithRouter(<Home />);

    cy.contains('Line Chart').should('be.visible');
    cy.get('ui5-card-header').first().click();

    cy.tick(2000);

    cy.contains('Bar Chart').should('be.visible');
  });

  it('navigates to the detail page from the progress card', () => {
    mountWithRouter(
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/detail" element={<Detail />} />
      </Routes>,
    );

    cy.get('ui5-card-header').eq(1).scrollIntoView().click();

    cy.contains('Detail Page').should('be.visible');
  });
});