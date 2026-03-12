import { faker } from '@faker-js/faker'

describe('Teste de API de Empresa', () => {
    const createdCompaniesId = [];

    // ==============================================================
    // TESTES DO ENDPOINT CREATECOMPANY (POST */api/company/create)
    // ==============================================================

    describe('Create Company Tests', () => {

        it('should not create new company without attribute name', () => {
            const company = {
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })
    
        it('should not create new company with null name', () => {
            const company = {
                name: null,
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })
    
        it('should not create new company without attribute cnpj', () => {
            const company = {
                name: faker.company.name(),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })
    
        it('should not create new company with null cnpj', () => {
            const company = {
                name: faker.company.name(),
                cnpj: null,
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })
    
        it('should not create new company without attribute adress', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })
    
        it('should not create new company with null adress', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: null
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company without cep in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company with null cep in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: null,
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company without country in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company with null country in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: null,
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company without state in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company with null state in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: null,
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company without city in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company with null city in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: null,
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company without street in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company with null street in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: null,
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company without number in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company with null number in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: null,
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company without district in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create new company with null district in address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: null
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(400);
                expect(response.body).to.have.property("message", "invalid data!");
            })
        })

        it('should not create two different companies with the same cnpj', () => {
            const cnpj = faker.string.numeric(14);
            const company1 = {
                name: faker.company.name(),
                cnpj: cnpj,
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            const company2 = {
                name: faker.company.name(),
                cnpj: cnpj,
                adress: {
                    cep: "87654-321",
                    country: "Brasil",
                    state: "RJ",
                    city: "Rio de Janeiro",
                    street: "Rua Secundária",
                    number: "456",
                    district: "Copacabana"
                }
            }
            cy.CreateCompany(company1).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(201);
                
                cy.CreateCompany(company2).then((response) => {
                    expect(response.status).to.eq(400);
                    expect(response.body).to.have.property("message");
                })
            })
        })

    
        it('should return 201 when creating a new company and validate header', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(201);
                expect(response.headers['content-type']).to.include('application/json');
            })
        })
    
        it('should create new company with complete address', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Avenida Paulista",
                    number: "1578",
                    district: "Bela Vista"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                expect(response.status).to.eq(201);
                const companyId = response.body.id;
                cy.GetCompanyById(companyId).then((response) => {
                    expect(response.body).to.have.property('name', company.name);
                    expect(response.body).to.have.property('cnpj', company.cnpj);
                })
            })
        })
    })

    // ==============================================================
    // TESTES DO ENDPOINT UPDATECOMPANY (PATCH */api/company/{id}/update)
    // ==============================================================

    describe('Update Company Tests', () => {

        it('should update existing company', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            const updateCompany = {
                name: "Updated Company Name",
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "98765-432",
                    country: "Brasil",
                    state: "SP",
                    city: "Rio de Janeiro",
                    street: "Rua Atualizada",
                    number: "456",
                    district: "Centro"
                }
            }
    
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                const companyId = response.body.id;
                cy.UpdateCompany(updateCompany, companyId).then((response) => {
                    expect(response.status).to.not.eq(500);
                })
            });
        })
    })

    // ==============================================================
    // TESTES DOS ENDPOINTS GETCOMPANYBYID E GETALLCOMPANIES (GET */api/company)
    // ==============================================================

    describe('Get Company Tests', () => {

        it('should get all companies', () => {
            cy.GetAllCompanies().then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body).to.be.an('array');
                expect(response.body[0]).to.have.property('id');
                expect(response.body[0]).to.have.property('name');
                expect(response.body[0]).to.have.property('cnpj');
                expect(response.body[0]).to.have.property('show');
            })
        })
    
        it('should get existent company by id', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                response.status === 201 
                    ? createdCompaniesId.push(response.body.id) 
                    : null;
                const companyId = response.body.id;
    
                cy.GetCompanyById(companyId).then((response) => {
                    expect(response.status).to.eq(200);
                    expect(response.body).to.have.property('id', companyId);
                    expect(response.body).to.have.property('name', company.name);
                    expect(response.body).to.have.property('cnpj', company.cnpj);
                })
            })
        })
    
        it('should not get non existent company by id', () => {
            cy.GetAllCompanies().then((response) => {
                const companies = response.body;
                const lastCompany = companies[companies.length - 1];
                const nonExistentCompany = parseInt(lastCompany.id) + 1000;
        
                cy.GetCompanyById(nonExistentCompany).then((response) => {
                    expect(response.status).to.eq(404);
                    expect(response.body).to.have.property("message", "requested data not found!");
                })
            })
    
        })
    })

    // ==============================================================
    // TESTES DO ENDPOINT DELETECOMPANY (DELETE */api/company/{id}/delete)
    // ==============================================================

    describe('Delete Company Tests', () => {

        it('should delete existing company', () => {
            const company = {
                name: faker.company.name(),
                cnpj: faker.string.numeric(14),
                adress: {
                    cep: "12345-678",
                    country: "Brasil",
                    state: "SP",
                    city: "São Paulo",
                    street: "Rua Principal",
                    number: "123",
                    district: "Centro"
                }
            }
            cy.CreateCompany(company).then((response) => {
                const companyId = response.body.id;
                expect(response.body).to.have.property("id");
                cy.DeleteCompany(companyId).then((response) => {
                    expect(response.status).to.eq(200);
                    expect(response.body).to.have.property("message", "data deleted successfully!");
                })
                cy.GetCompanyById(companyId).then((response) => {
                    expect(response.body.show).to.eq("0");
                })
            })
        })
    })

    after(() => {
        return cy.DeleteAllCreatedCompanies(createdCompaniesId);
    })
})
