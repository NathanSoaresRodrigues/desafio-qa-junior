// **********************************************
// Commands para interações com a interface web
// **********************************************

Cypress.Commands.add('CreateNewUserFromUI', (user) => {
    cy.get('#new-user').click();
    if (user.name) {
        cy.get('[placeholder="Nome"]').type(user.name);
    }

    if (user.email) {
        cy.get('[placeholder="Email"]').type(user.email);
    }

    if (user.phone) {
        cy.get('[placeholder="Telefone"]').type(user.phone);
    }

    if (user.city) {
        cy.get('[placeholder="Cidade de nascimento"]').type(user.city);
    }

    if (user.birthDate) {
        cy.get('[placeholder="Data de nascimento"]').type(user.birthDate);
    }

    if (user.companies) {

        cy.get('#search_input')
            .click();

        cy.contains('.option', user.companies[0], { timeout: 5000 })
            .click();

        // Clica em outro campo para fechar a lista de empresas
        cy.get('[placeholder="Nome"]').click();
    }


    // Clica no botão para enviar formulário
    cy.get('[type="submit"]').click();
})

Cypress.Commands.add('DeleteUserFromUI', (userName) => {
    cy.contains('tr', userName)
        .within(() => {
            cy.get('img[alt="delete"]').click();
        });
    cy.get('.swal2-confirm').click();
})

Cypress.Commands.add('UpdateUserFromUI', (userName) => {
    cy.contains('tr', userName)
        .within(() => {
            cy.get('img[alt="edit"]').click();
        });
});