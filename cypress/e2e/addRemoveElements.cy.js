describe('Add/Remove Elements', () => {

  it('should add and remove elements correctly', () => {
    // Visit homepage
    cy.visit('https://the-internet.herokuapp.com/')

    // Navigate to Add/Remove Elements page
    cy.contains('Add/Remove Elements').click()

    // Verify URL
    cy.url().should('include', '/add_remove_elements/')

    // Click Add Element button 3 times
    for (let i = 0; i < 3; i++) {
      cy.contains('Add Element').click()
    }

    // Verify 3 Delete buttons appear
    cy.get('.added-manually').should('have.length', 3)

    // Remove the first Delete button
    cy.get('.added-manually').first().click()

    // Verify 2 Delete buttons remain
    cy.get('.added-manually').should('have.length', 2)
  })

})