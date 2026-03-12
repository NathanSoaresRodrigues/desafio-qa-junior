import { faker } from '@faker-js/faker'

describe('Teste de API de Usuário', () => {
    const createdUsersId = [];

    // ==============================================================
    // TESTES DO ENDPOINT CREATEUSER (POST */api/user/create)
    // ==============================================================

    describe('Create User Tests', () => {

        it('should not create new user without attribute name', () => {
            const user = {
                email: faker.internet.email(),
                companies: [1]
            }
            cy.CreateUser(user).then((response) => {
                response.status === 200 
                    ? createdUsersId.push(response.body.id_user) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })
    
        it('should not create new user with null name', () => {
            const user = {
                name: null,
                email: faker.internet.email(),
                companies: [1]
            }
            cy.CreateUser(user).then((response) => {
                response.status === 200 
                    ? createdUsersId.push(response.body.id_user) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })
    
        it('should not create new user without attribute email', () => {
            const user = {
                name: faker.person.fullName(),
                companies: [1]
            }
            cy.CreateUser(user).then((response) => {
                response.status === 200 
                    ? createdUsersId.push(response.body.id_user) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })
    
        it('should not create new user with null email', () => {
            const user = {
                name: faker.person.fullName(),
                email: null,
                companies: [1]
            }
            cy.CreateUser(user).then((response) => {
                response.status === 200 
                    ? createdUsersId.push(response.body.id_user) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })
    
        it('should not create new user without attribute companies', () => {
            const user = {
                name: faker.person.fullName(),
                email: faker.internet.email(),
            }
            cy.CreateUser(user).then((response) => {
                response.status === 200 
                    ? createdUsersId.push(response.body.id_user) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })
    
        it('should not create new user with null companies', () => {
            const user = {
                name: faker.person.fullName(),
                email: faker.internet.email(),
                companies: []
            }
            cy.CreateUser(user).then((response) => {
                response.status === 200 
                    ? createdUsersId.push(response.body.id_user) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create two different users with the same email', () => {
            const email = faker.internet.email();
            const user1 = {
                name: faker.person.fullName(),
                email: email,
                companies: [1]
            }
            const user2 = {
                name: faker.person.fullName(),
                email: email,
                companies: [4]
            }
            cy.CreateUser(user1).then((response) => {
                response.status === 200 
                    ? createdUsersId.push(response.body.id_user) 
                    : null;
                expect(response.status).to.eq(200);
                
                cy.CreateUser(user2).then((response) => {
                    response.status === 200 
                        ? createdUsersId.push(response.body.id_user) 
                        : null;
                    expect(response.status).to.eq(400);
                    expect(response.body).to.have.property("message");
                })
            })
        })
    
        it('should return 201 when creating a new user and validate header', () => {
            const user = {
                name: faker.person.fullName(),
                email: faker.internet.email(),
                companies: [1]
            }
            cy.CreateUser(user).then((response) => {
                response.status === 200 
                    ? createdUsersId.push(response.body.id_user) 
                    : null;
                expect(response.status).to.eq(201);
                expect(response.headers['content-type']).to.include('application/json');
            })
        })
    
        it('should create new user with one company', () => {
            const user = {
                name: faker.person.fullName(),
                email: faker.internet.email(),
                companies: [1]
            }
            const company = " QA Station"
            cy.CreateUser(user).then((response) => {
                response.status === 200 
                    ? createdUsersId.push(response.body.id_user) 
                    : null;
                const userId = response.body.id_user;
                cy.GetUserById(userId).then((response) => {
                    expect(response.body).to.have.property('name', user.name);
                    expect(response.body).to.have.property('email', user.email);
                    expect(response.body).to.have.property('companies', company);
                })
            })
        })
    
        it('should create new user with two or more companies', () => {
            const user = {
                name: faker.person.fullName(),
                email: faker.internet.email(),
                companies: [1, 4, 5]
            }
            cy.CreateUser(user).then((response) => {
                response.status === 200 
                    ? createdUsersId.push(response.body.id_user) 
                    : null;
                const userId = response.body.id_user;
                cy.GetUserById(userId).then((response) => {
                    expect(response.body).to.have.property('name', user.name);
                    expect(response.body).to.have.property('email', user.email);
                })
            })
        })
    })

    // ==============================================================
    // TESTES DO ENDPOINT UPDATEUSER (PATCH */api/user/{id}/update)
    // ==============================================================

    describe('Update User Tests', () => {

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
    })

    // ==============================================================
    // TESTES DOS ENDPOINTS GETUSERBYID E GETALLUSERS (GET */api/user)
    // ==============================================================

    describe('Get User Tests', () => {

        it('should get all users', () => {
            cy.GetAllUsers().then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body).to.be.an('array');
                expect(response.body[0]).to.have.property('id_user');
                expect(response.body[0]).to.have.property('name');
                expect(response.body[0]).to.have.property('email');
                expect(response.body[0]).to.have.property('companies');
                expect(response.body[0]).to.have.property('show');
            })
        })
    
        it('should get existent user by id', () => {
            const user = {
                name: faker.person.fullName(),
                email: faker.internet.email(),
                companies: [1]
            }
            const company = " QA Station"
            cy.CreateUser(user).then((response) => {
                response.status === 200 
                    ? createdUsersId.push(response.body.id_user) 
                    : null;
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

        it("should show all the user's companies", () => {
            const user = {
                name: faker.person.fullName(),
                email: faker.internet.email(),
                companies: [1, 4, 5]
            }
            const companies = " QA Station, Compliance Station, Contato Seguro"
            cy.CreateUser(user).then((response) => {
                response.status === 200 
                    ? createdUsersId.push(response.body.id_user) 
                    : null;
                const userId = response.body.id_user;
    
                cy.GetUserById(userId).then((response) => {
                    expect(response.status).to.eq(200);
                    expect(response.body).to.have.property('id_user', userId);
                    expect(response.body).to.have.property('name', user.name);
                    expect(response.body).to.have.property('email', user.email);
                    expect(response.body).to.have.property('companies', companies);
                })
            })
        })
    
        it('should not get non existent user by id', () => {
            cy.GetAllUsers().then((response) => {
                const users = response.body;
                const lastUser = users[users.length - 1];
                const nonExistentUser = parseInt(lastUser.id_user) + 1;
        
                cy.GetUserById(nonExistentUser).then((response) => {
                    expect(response.status).to.eq(404);
                    expect(response.body).to.have.property("message", "requested data not found!");
                })
            })
    
        })
    })

    // ==============================================================
    // TESTES DO ENDPOINT DELETEUSER (DELETE */api/user/{id}/delete)
    // ==============================================================

    describe('Delete User Tests', () => {

        it('should delete existing user', () => {
            const user = {
                name: faker.person.fullName(),
                email: faker.internet.email(),
                companies: [1]
            }
            cy.CreateUser(user).then((response) => {
                const userId = response.body.id_user;
                expect(response.body.show).to.eq("1");
                cy.DeleteUser(userId).then((response) => {
                    expect(response.status).to.eq(200);
                    expect(response.body).to.have.property("message", "data deleted successfully!");
                })
                cy.GetUserById(userId).then((response) => {
                    expect(response.body.show).to.eq("0");
                })
            })
        })
    })

    after(() => {
        return cy.DeleteAllCreatedUsers(createdUsersId);
    })
})