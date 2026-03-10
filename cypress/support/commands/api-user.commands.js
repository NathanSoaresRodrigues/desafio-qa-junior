// *************************************
// Requests para os endpoints de usuário
// *************************************

Cypress.Commands.add('CreateUser', (user) => {
    cy.request({
            method: 'POST',
            url: 'http://localhost:8400/api/user/create',
            body: user
        })
})
Cypress.Commands.add('UpdateUser', (user, userId) => {
    cy.request({
        method: 'PATCH',
        url: `http://localhost:8400/api/user/${userId}/update`,
        failOnStatusCode: false, 
        body: {
            "name": user.name,
            "email": user.email,
            "companies": user.companies
        }
    })
})

Cypress.Commands.add('DeleteUser', (userId) => {
    cy.request({
        method: 'DELETE',
        url: `http://localhost:8400/api/user/${userId}/delete`
    })
})


Cypress.Commands.add('GetUserById', (userId) => {
    cy.request({
        method: 'GET',
        url: `http://localhost:8400/api/user/${userId}`
    })
})

Cypress.Commands.add('GetAllUsers', () => {
    cy.request({
        method: 'GET',
        url: 'http://localhost:8400/api/user'
    })
})

Cypress.Commands.add('DeleteAllUsers',  () => {
    cy.GetAllUsers().then((response) => {
        const users = response.body;

        const visibleUsers = users.filter(user => user.show === 1);

        visibleUsers.forEach(user => {
            cy.DeleteUser(user.id_user);
        })
    })
})