describe('App', () => {
  beforeEach(() => {
    cy.visit('/') 
  })

  it('loads the homepage', () => {
    cy.get('body').should('be.visible')
  })

  it('has a title', () => {
    cy.title().should('not.be.empty')
  })
    it('has a Categories', () => {
    cy.get('categories').should('not.be.empty')
  })
})