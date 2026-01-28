describe('A/B Testing Menu', () => {

  it('should open the A/B Testing page and verify content', () => {
    // Visit the homepage
    cy.visit('https://the-internet.herokuapp.com/')

    // Click the A/B Testing link
    cy.contains('A/B Testing').click()

    // Verify URL
    cy.url().should('include', '/abtest')

    // Verify page heading
    cy.get('h3').should('contain.text', 'A/B Test')

    // Verify body text exists (content varies randomly)
    cy.get('p').should('be.visible')
  })

})