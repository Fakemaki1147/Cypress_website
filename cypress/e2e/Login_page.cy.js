import { LOGIN_URL,
         USERNAME_INPUT,
         PASSWORD_INPUT, 
         SUBMIT_BUTTON, 
         INVENTORY_URL,
         ERROR_BUTTON,
        
        } from '../e2e/Test_data/conn.js';
import { loginData } from '../e2e/Test_data/Login_data.js';

  beforeEach(() => {
      cy.visit(LOGIN_URL); 
  });

describe('Login_page', () => {
it('TSC001', () => {
        const testData = loginData.find(data => data.name === 'TSC001_data');
        
        cy.get(USERNAME_INPUT)
            .clear()
            .type(testData.username)
            .should('have.value', testData.username);
        
        cy.get(PASSWORD_INPUT)
            .clear()
            .type(testData.password)
            .should('have.value', testData.password);
        
        cy.get(SUBMIT_BUTTON).click();

        cy.url().should('include', INVENTORY_URL);
    });

it('TSC006', () => {
        const testData = loginData.find(data => data.name === 'TSC006_data');
        
        cy.get(USERNAME_INPUT)
            .clear()
            .type(testData.username)
            .should('have.value', testData.username);
        
        cy.get(PASSWORD_INPUT)
            .clear()
            .type(testData.password)
            .should('have.value', testData.password);
        cy.get(SUBMIT_BUTTON).click();

        cy.get(ERROR_BUTTON).should('be.visible');
    });

it('TSC007', () => {
        const testData = loginData.find(data => data.name === 'TSC007_data');
        
        cy.get(PASSWORD_INPUT)
            .clear()
            .type(testData.password)
            .should('have.value', testData.password);
        cy.get(SUBMIT_BUTTON).click();

        cy.get(ERROR_BUTTON).should('be.visible');
});

it('TSC008', () => {
        const testData = loginData.find(data => data.name === 'TSC008_data');
        
        cy.get(USERNAME_INPUT)
            .clear()
            .type(testData.username)
            .should('have.value', testData.username);

        cy.get(SUBMIT_BUTTON).click();

        cy.get(ERROR_BUTTON).should('be.visible');
    });

it('TSC009', () => {
        const testData = loginData.find(data => data.name === 'TSC009_data');
        
        cy.get(SUBMIT_BUTTON).click();

        cy.get(ERROR_BUTTON).should('be.visible');
    });

it('TSC010', () => {
        const testData = loginData.find(data => data.name === 'TSC010_data');
        
        cy.get(USERNAME_INPUT)
            .clear()
            .type(testData.username)
            .should('have.value', testData.username);

        cy.get(PASSWORD_INPUT)
            .clear()
            .type(testData.password)
            .should('have.value', testData.password);

        cy.get(SUBMIT_BUTTON).click();
        cy.get(ERROR_BUTTON).should('be.visible');
    });

it('TSC011', () => {
        const testData = loginData.find(data => data.name === 'TSC011_data');
        
        cy.get(USERNAME_INPUT)
            .clear()
            .type(testData.username)
            .should('have.value', testData.username);

        cy.get(PASSWORD_INPUT)
            .clear()
            .type(testData.password)
            .should('have.value', testData.password);

        cy.get(SUBMIT_BUTTON).click();
        cy.get(ERROR_BUTTON).should('be.visible');
    });

it('TSC012', () => {
        const testData = loginData.find(data => data.name === 'TSC012_data');
        
        cy.get(USERNAME_INPUT)
            .clear()
            .type(testData.username)
            .should('have.value', testData.username);

        cy.get(PASSWORD_INPUT)
            .clear()
            .type(testData.password)
            .should('have.value', testData.password);

        cy.get(SUBMIT_BUTTON).click();
        cy.get(ERROR_BUTTON).should('be.visible');
    });

it('TSC014 ยังไม่เสร็จ', () => {
    //ยังเช็คจดจำ password ไม่ได้
        const testData = loginData.find(data => data.name === 'TSC001_data');
        
        cy.get(USERNAME_INPUT)
            .clear()
            .type(testData.username)
            .should('have.value', testData.username);

        cy.get(PASSWORD_INPUT)
            .clear()
            .type(testData.password)
            .should('have.value', testData.password);

        cy.get(SUBMIT_BUTTON).click();
        cy.url().should('include', INVENTORY_URL);

        cy.visit(LOGIN_URL);
    });

it('TSC015 ยังไม่เสร็จ', () => {
    //ยังเช็คไม่จดจำไม่ได้
        const testData = loginData.find(data => data.name === 'TSC001_data');
        
        cy.get(USERNAME_INPUT)
            .clear()
            .type(testData.username)
            .should('have.value', testData.username);

        cy.get(PASSWORD_INPUT)
            .clear()
            .type(testData.password)
            .should('have.value', testData.password);

        cy.get(SUBMIT_BUTTON).click();
        cy.url().should('include', INVENTORY_URL);

        cy.visit(LOGIN_URL);
    });

    // it('TSC006', () => {});
    // it('TSC007', () => {});
    // it('TSC008', () => {});
    // it('TSC009', () => {});
    // it('TSC010', () => {});
    // it('TSC011', () => {});
    // it('TSC012', () => {});
    // it('TSC013', () => {});
    // it('TSC014', () => {});
    // it('TSC015', () => {});
});