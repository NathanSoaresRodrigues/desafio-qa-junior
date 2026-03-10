import { faker } from '@faker-js/faker'

describe('Teste de API de Usuário', () => {

    after(() => {
        cy.DeleteAllUsers();
    })

    it('should create new user with one company', () => {
        const user = {
            name: faker.person.fullName(),
            email: faker.internet.email(),
            companies: [1]
        }
        cy.CreateUser(user).then((response) => {
            expect(response.status).to.eq(201);
            expect(response.body).to.have.property('id_user');
        })
    })

    it('should create new user with two or more companies', () => {
        const user = {
            name: faker.person.fullName(),
            email: faker.internet.email(),
            companies: [1, 4, 5]
        }
        cy.CreateUser(user).then((response) => {
            expect(response.status).to.eq(201);
        })
    })

    it('should update existing user', () => {
        const user = {
            name: faker.person.fullName(),
            email: faker.internet.email(),
            companies: [1]
        }
        const updateUser = {
            name: "Updated Person",
            email: "updatedemail@example.com",
            companies: [4]
        }

        cy.CreateUser(user).then((response) => {
            const userId = response.body.id_user;
            cy.UpdateUser(updateUser, userId).then((response) => {
                expect(response.status).to.not.eq(500);
            })
        });
    })

    it.only('should get user by id', () => {
        const user = {
            name: faker.person.fullName(),
            email: faker.internet.email(),
            companies: [1]
        }
        const company = " QA Station"
        cy.CreateUser(user).then((response) => {
            const userId = response.body.id_user;

            cy.GetUserById(userId).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body).to.have.property('id_user', userId);
                expect(response.body).to.have.property('name', user.name);
                expect(response.body).to.have.property('email', user.email);
                expect(response.body).to.have.property('companies', company);
            })
        })
    })
})