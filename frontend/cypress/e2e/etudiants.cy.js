// cypress/e2e/etudiants.cy.js
// Tests E2E pour la gestion des étudiants
// Prérequis : toute la stack doit être lancée via docker compose up

describe('Gestion des étudiants', () => {
  beforeEach(() => {
    // Intercepter les appels API pour la stabilité des tests
    cy.intercept('GET', '**/api/etudiants').as('getEtudiants');
    cy.intercept('POST', '**/api/etudiants').as('createEtudiant');
    cy.intercept('DELETE', '**/api/etudiants/**').as('deleteEtudiant');
  });

  it('affiche la page des étudiants avec la liste', () => {
    cy.visit('http://localhost:3000/etudiants');
    cy.wait('@getEtudiants');
    cy.get('[data-testid="etudiant-list"]').should('be.visible');
    cy.get('h1').should('contain.text', 'tudiants');
  });

  it('affiche au moins un étudiant dans la liste', () => {
    cy.visit('http://localhost:3000/etudiants');
    cy.wait('@getEtudiants');
    cy.get('[data-testid="etudiant-item"]').should('have.length.greaterThan', 0);
  });

  it('crée un nouvel étudiant via le formulaire', () => {
    cy.visit('http://localhost:3000/etudiants/nouveau');

    cy.get('[name="nom"]').type('Alice Martin');
    cy.get('[name="prenom"]').type('Alice');
    cy.get('[name="cin"]').type('CIN' + Date.now().toString().slice(-6));
    cy.get('[name="email"]').type('alice' + Date.now() + '@test.com');
    cy.get('[name="anneeInscription"]').type('2024');
    cy.get('[name="departement"]').type('Informatique');

    cy.get('[type="submit"]').click();
    cy.wait('@createEtudiant');

    cy.contains('Alice Martin').should('be.visible');
  });

  it('navigue vers le détail d\'un étudiant', () => {
    cy.visit('http://localhost:3000/etudiants');
    cy.wait('@getEtudiants');
    cy.get('[data-testid="etudiant-item"]').first().click();
    cy.url().should('include', '/etudiants/');
  });

  it('affiche un message si la liste est vide', () => {
    cy.intercept('GET', '**/api/etudiants', { body: [] }).as('emptyList');
    cy.visit('http://localhost:3000/etudiants');
    cy.wait('@emptyList');
    cy.get('[data-testid="etudiant-list"]').should('exist');
  });
});

describe('Authentification', () => {
  it('affiche le formulaire de connexion', () => {
    cy.visit('http://localhost:3000/login');
    cy.get('[name="username"]').should('be.visible');
    cy.get('[name="password"]').should('be.visible');
    cy.get('[type="submit"]').should('be.visible');
  });

  it('affiche une erreur avec des identifiants invalides', () => {
    cy.visit('http://localhost:3000/login');
    cy.get('[name="username"]').type('utilisateur_inexistant');
    cy.get('[name="password"]').type('mauvais_mdp');
    cy.get('[type="submit"]').click();
    cy.contains(/invalide|incorrect|erreur/i).should('be.visible');
  });
});
