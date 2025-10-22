/// <reference types="cypress" />

describe('US-012 - Validação de cadastro', () => {
  it('Preenchimento de campos obrigatórios', () => {
    cy.visit('http://localhost:8080/')
    cy.get('#signup-lastname').type('Cypress')
    cy.get('#signup-firstname').type('Automation')
    cy.get('#signup-email').type('emailcypressBR@cypress.com')
    cy.get('#signup-phone').type('0800111109')
    cy.get('#signup-password').type('Pass@word1')
    cy.get('#signup-button').click()
    cy.get('#signup-response').should('contain' , 'Cadastro realizado com sucesso!')
  })
})