import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router-dom';

export function mountWithRouter(
  component: ReactNode,
  initialEntries: string[] = ['/home'],
) {
  cy.mount(<MemoryRouter initialEntries={initialEntries}>{component}</MemoryRouter>);
}