// *************************************
// Requests para os endpoints de usuário
// *************************************

Cypress.Commands.add('CreateCompany', (company) => {
    cy.request({
            method: 'POST',
            url: 'http://localhost:8400/api/company/create',
            body: company
        })
})
Cypress.Commands.add('UpdateCompany', (company, companyId) => {
    cy.request({
        method: 'PATCH',
        url: `http://localhost:8400/api/company/${companyId}/update`,
        failOnStatusCode: false, 
        body: company
    })
})

Cypress.Commands.add('DeleteCompany', (companyId) => {
    cy.request({
        method: 'DELETE',
        url: `http://localhost:8400/api/company/${companyId}/delete`
    })
})


Cypress.Commands.add('GetCompanyById', (companyId) => {
    cy.request({
        method: 'GET',
        url: `http://localhost:8400/api/company/${companyId}`
    })
})

Cypress.Commands.add('GetAllCompanies', () => {
    cy.request({
        method: 'GET',
        url: 'http://localhost:8400/api/company'
    })
})

Cypress.Commands.add('DeleteAllCompanies',  () => {
    cy.GetAllCompanies().then((response) => {
        const companies = response.body;
        const nonExistentCompany = companies.filter(company => company.id_company > 5);
        const visibleCompanies = nonExistentCompany.filter(company => company.show === 1);

        visibleCompanies.forEach(company => {
            cy.DeleteCompany(company.id_company);
        })
    })
})