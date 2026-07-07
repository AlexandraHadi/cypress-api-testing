let userId;
let email;

// Test Case 1: GET
describe('GoRest API Testing', () => {

    it('GET - should retrieve users successfully', () => {

        cy.apiRequest('GET', '/public/v2/users')
            .then((response) => {

                expect(response.status).to.eq(200);
                expect(response.body).to.be.an('array');

            });

    });

    // Test Case 2: POST
    it('POST - should create a new user successfully', () => {

        email = `john${Date.now()}@gmail.com`;

        cy.apiRequest('POST', '/public/v2/users', {

            body: {
                name: 'John Doe',
                email: email,
                gender: 'male',
                status: 'active'
            }

        }).then((response) => {

            expect(response.status).to.eq(201);

            expect(response.body.name).to.eq('John Doe');
            expect(response.body.email).to.eq(email);
            expect(response.body.gender).to.eq('male');
            expect(response.body.status).to.eq('active');

            expect(response.body).to.have.property('id');

            // simpan id untuk PUT & DELETE
            userId = response.body.id;

        });

    });

    // Test Case 3: PUT
    it('PUT - should update user successfully', () => {

        cy.then(() => {

            cy.apiRequest('PUT', `/public/v2/users/${userId}`, {

                body: {
                    name: 'John Doe Updated'
                }

            }).then((response) => {

                expect(response.status).to.eq(200);
                expect(response.body.name).to.eq('John Doe Updated');

            });

        });

    });

    // Test Case 4: DELETE
    it('DELETE - should delete user successfully', () => {

        cy.then(() => {

            cy.apiRequest('DELETE', `/public/v2/users/${userId}`)
                .then((response) => {

                    expect(response.status).to.eq(204);

                });

        });

    });

});