import { 
        COMPANY_INPUT,
        REGISTER_URL,
        NITINUMBER_INPUT,
        BUSINESSTYPE_INPUT,
        POSITIONCOMPANY_INPUT,
        COMPANYPHONE_INPUT,
        EMAIL_INPUT,
        FNAME_LNAME_INPUT,
        IDNUMBER_INPUT,
        POSITION_INPUT,
        CEONUMBER_INPUT,
        NEXT_BUTTON,
        Rnitinumber,
        REGISTER_ERROR_BUTTON,
        Text_numeric12,
        Rcompanyphone,
        Ridnumber,
        Rceonumber,
        Text_numeric10,
        Text_numeric13,
        Rcompany255,
        Rbusinesstype255,
        Rcomaddress255,
        Remail255,
        Rfullname255,
        Rposition255,
        HOME_URL,
        File_one,
        File_two,
        File_three,
        File_four,
        SUBMIT_register,
        Completed,
        Rupload,
        } from '../e2e/Test_data/conn.js';
import { RegisterData } from '../e2e/Test_data/Register_data.js';

  beforeEach(() => {
      cy.visit(REGISTER_URL); 
  });

describe('Register_page', () => {
    it('TSC034 ชื่อองค์กร - ภาษาไทย', () => {
        const testData = RegisterData.find(data => data.name === 'TSC034_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC036 ชื่อองค์กร - ภาษาอังกฤษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC036_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC037 ชื่อองค์กร - ตัวเลข', () => {
        const testData = RegisterData.find(data => data.name === 'TSC037_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC038 ชื่อองค์กร - อักษรพิเศษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC038_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC039 ชื่อองค์กร - รวม', () => {
        const testData = RegisterData.find(data => data.name === 'TSC039_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC040 ชื่อองค์กร - >255', () => {
        const testData = RegisterData.find(data => data.name === 'TSC040_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rcompany255).should('be.visible');
    });
    it('TSC041 ชื่อองค์กร - ไม่กรอก', () => {
        const testData = RegisterData.find(data => data.name === 'TSC041_data');
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON)
        .click()
        cy.get(REGISTER_ERROR_BUTTON).should('be.visible');
    });
//-----------------------------------------------------------------------------
    it('TSC042 เลขนิติ - ภาษาไทย', () => {
        const testData = RegisterData.find(data => data.name === 'TSC042_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON)
        .click()
        
        cy.get(Rnitinumber).should('be.visible');
    });
    it('TSC044 เลขนิติ - ภาษาอังกฤษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC044_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON)
        .click()

        cy.get(Rnitinumber).should('be.visible');
    });

        it('TSC045  เลขนิติ - ตัวเลข', () => {
        const testData = RegisterData.find(data => data.name === 'TSC045_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC046 เลขนิติ - ตัวอักษรพิเศษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC046_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON)
        .click()

        cy.get(Rnitinumber).should('be.visible');
    });
    it('TSC047 เลขนิติ - รวม', () => {
        const testData = RegisterData.find(data => data.name === 'TSC047_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON)
        .click()

        cy.get(Rnitinumber).should('be.visible');
    });
    it('TSC048 เลขนิติ - น้อยกว่า 12 ตัวอักษร', () => {
        const testData = RegisterData.find(data => data.name === 'TSC048_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON)
        .click()
        cy.get(Rnitinumber).should('be.visible');

    });
    it('TSC049 เลขนิติ - มากกว่า 12 ตัวอักษร', () => {
        const testData = RegisterData.find(data => data.name === 'TSC049_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);
        
        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON)
        .click()

        cy.get(Rnitinumber).should('be.visible');
    });
    it('TSC050 เลขนิติ - ไม่กรอก', () => {
        const testData = RegisterData.find(data => data.name === 'TSC050_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON)
        .click()
        cy.get(Rnitinumber).should('be.visible');
        cy.get(REGISTER_ERROR_BUTTON).should('be.visible');
    });
    it('TSC053 ประเภทกิจการ - ภาษาอังกฤษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC053_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC054 ประเภทกิจการ - ตัวเลข', () => {
        const testData = RegisterData.find(data => data.name === 'TSC054_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
        it('TSC055 ประเภทกิจการ - ตัวอักษรพิเศษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC055_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
        it('TSC056  ประเภทกิจการ - รวม', () => {
        const testData = RegisterData.find(data => data.name === 'TSC056_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
        it('TSC057 ประเภทกิจการ - >255', () => {
        const testData = RegisterData.find(data => data.name === 'TSC057_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rbusinesstype255).should('be.visible');
    });
        it('TSC058 ประเภทกิจการ - ไม่กรอก', () => {
        const testData = RegisterData.find(data => data.name === 'TSC058_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(REGISTER_ERROR_BUTTON).should('be.visible');
    });
    it('TSC061 ที่อยู่บริษัท - ภาษาอังกฤษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC061_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC062 ที่อยู่บริษัท - ตัวเลข', () => {
        const testData = RegisterData.find(data => data.name === 'TSC062_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC063 ที่อยู่บริษัท - ตัวอักษรพิเศษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC063_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC064 ที่อยู่บริษัท - รวม', () => {
        const testData = RegisterData.find(data => data.name === 'TSC064_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC065 ที่อยู่บริษัท - >255', () => {
        const testData = RegisterData.find(data => data.name === 'TSC065_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rcomaddress255).should('be.visible');
    });
    it('TSC066 ที่อยู่บริษัท - ไม่กรอก', () => {
        const testData = RegisterData.find(data => data.name === 'TSC066_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(REGISTER_ERROR_BUTTON).should('be.visible');
    });
    it('TSC067 เบอร์องค์กร - ภาษาไทย', () => {
        const testData = RegisterData.find(data => data.name === 'TSC067_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rcompanyphone).should('be.visible');
    });
    it('TSC069 เบอร์องค์กร - ภาษาอังกฤษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC069_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rcompanyphone).should('be.visible');
    });
    it('TSC070 เบอร์องค์กร - ตัวเลข', () => {
        const testData = RegisterData.find(data => data.name === 'TSC070_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC071 เบอร์องค์กร - ตัวอักษรพิเศษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC071_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rcompanyphone).should('be.visible');
    });
    it('TSC072 เบอร์องค์กร - รวม', () => {
        const testData = RegisterData.find(data => data.name === 'TSC072_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rcompanyphone).should('be.visible');
    });
    it('TSC073 เบอร์องค์กร - น้อยกว่า 10 ตัวอักษร', () => {
        const testData = RegisterData.find(data => data.name === 'TSC073_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rcompanyphone).should('be.visible');
    });
    it('TSC074 เบอร์องค์กร - มากกว่า 10', () => {
        const testData = RegisterData.find(data => data.name === 'TSC074_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rcompanyphone).should('be.visible');
    });
    it('TSC075 เบอร์องค์กร - ไม่กรอก', () => {
        const testData = RegisterData.find(data => data.name === 'TSC075_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rcompanyphone).should('be.visible');
    });
    it('TSC077 อีเมล - ไม่มี @', () => {
        const testData = RegisterData.find(data => data.name === 'TSC077_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(REGISTER_ERROR_BUTTON).should('be.visible');
    });
    it('TSC078 อีเมล - ไม่มี .', () => {
        const testData = RegisterData.find(data => data.name === 'TSC078_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(REGISTER_ERROR_BUTTON).should('be.visible');
    });
    it('TSC079 อีเมล - ไม่มี @, .', () => {
        const testData = RegisterData.find(data => data.name === 'TSC079_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(REGISTER_ERROR_BUTTON).should('be.visible');
    });
    it('TSC080 อีเมล - มีแค่ @, .', () => {
        const testData = RegisterData.find(data => data.name === 'TSC080_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(REGISTER_ERROR_BUTTON).should('be.visible');
    });

    it('TSC081 อีเมล - มีแค่ ., @', () => {
        const testData = RegisterData.find(data => data.name === 'TSC081_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(REGISTER_ERROR_BUTTON).should('be.visible');
    });

    it('TSC082 อีเมล - ไม่กรอก', () => {
        const testData = RegisterData.find(data => data.name === 'TSC082_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(REGISTER_ERROR_BUTTON).should('be.visible');
    });
    it('TSC085 full-name ภาษาอังกฤษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC085_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC086 full-name ตัวเลข', () => {
        const testData = RegisterData.find(data => data.name === 'TSC086_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rfullname255).should('be.visible');
    });
    it('TSC087 full-name ตัวอักษรพิเศษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC087_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rfullname255).should('be.visible');
    });
    it('TSC088 full-name รวม', () => {
        const testData = RegisterData.find(data => data.name === 'TSC088_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rfullname255).should('be.visible');
    });
    it('TSC089 full-name ช่องว่าง', () => {
        const testData = RegisterData.find(data => data.name === 'TSC089_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rfullname255).should('be.visible');
    });
    it('TSC090 full-name >255', () => {
        const testData = RegisterData.find(data => data.name === 'TSC090_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rfullname255).should('be.visible');
    });
    it('TSC091 full-name ไม่กรอก', () => {
        const testData = RegisterData.find(data => data.name === 'TSC091_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rfullname255).should('be.visible');
    });
    it('TSC092 บัตรประชาชน - ภาษาไทย', () => {
        const testData = RegisterData.find(data => data.name === 'TSC092_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Ridnumber).should('be.visible');
    });
    it('TSC094 บัตรประชาชน - ภาษาอังกฤษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC094_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Ridnumber).should('be.visible');
    });
    it('TSC095 บัตรประชาชน - ตัวเลข', () => {
        const testData = RegisterData.find(data => data.name === 'TSC095_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC096 บัตรประชาชน - ตัวอักษรพิเศษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC096_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Ridnumber).should('be.visible');
    });
    it('TSC097 บัตรประชาชน - รวม', () => {
        const testData = RegisterData.find(data => data.name === 'TSC097_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Ridnumber).should('be.visible');
    });
    it('TSC098 บัตรประชาชน - น้อยกว่า 13 ตัวอักษร', () => {
        const testData = RegisterData.find(data => data.name === 'TSC098_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Ridnumber).should('be.visible');
    });
    it('TSC099 บัตรประชาชน - มากกว่า 13 ตัวอักษร', () => {
        const testData = RegisterData.find(data => data.name === 'TSC099_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Ridnumber).should('be.visible');
    });
    it('TSC100 บัตรประชาชน - ไม่กรอก', () => {
        const testData = RegisterData.find(data => data.name === 'TSC100_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Ridnumber).should('be.visible');
    });
    it('TSC101 ตำแหน่ง - ภาษาไทย', () => {
        const testData = RegisterData.find(data => data.name === 'TSC099_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC104 ตำแหน่ง - ตัวเลข', () => {
        const testData = RegisterData.find(data => data.name === 'TSC104_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC105 ตำแหน่ง - ตัวอักษรพิเศษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC105_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC106 ตำแหน่ง - รวม', () => {
        const testData = RegisterData.find(data => data.name === 'TSC106_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC107 ตำแหน่ง - >255', () => {
        const testData = RegisterData.find(data => data.name === 'TSC107_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC108 ตำแหน่ง - ไม่กรอก', () => {
        const testData = RegisterData.find(data => data.name === 'TSC108_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(REGISTER_ERROR_BUTTON).should('be.visible');
    });
    it('TSC109 เบอร์โทรผู้มีอำนาจ - ภาษาไทย', () => {
        const testData = RegisterData.find(data => data.name === 'TSC109_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rceonumber).should('be.visible');
    });
    it('TSC111 เบอร์โทรผู้มีอำนาจ - ภาษาอังกฤษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC111_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rceonumber).should('be.visible');
    });
    it('TSC112 เบอร์โทรผู้มีอำนาจ - ตัวเลข', () => {
        const testData = RegisterData.find(data => data.name === 'TSC112_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.url().should('include', HOME_URL);
    });
    it('TSC113 เบอร์โทรผู้มีอำนาจ - ตัวอักษรพิเศษ', () => {
        const testData = RegisterData.find(data => data.name === 'TSC113_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rceonumber).should('be.visible');
    });
    it('TSC114 เบอร์โทรผู้มีอำนาจ - รวม', () => {
        const testData = RegisterData.find(data => data.name === 'TSC114_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rceonumber).should('be.visible');
    });
    it('TSC115 เบอร์โทรผู้มีอำนาจ - น้อยกว่า 10 ตัวอักษร', () => {
        const testData = RegisterData.find(data => data.name === 'TSC114_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rceonumber).should('be.visible');
    });
    it('TSC116 เบอร์โทรผู้มีอำนาจ - มากกว่า 10 ตัวอักษร', () => {
        const testData = RegisterData.find(data => data.name === 'TSC114_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rceonumber).should('be.visible');
    });
    it('TSC117 เบอร์โทรผู้มีอำนาจ - ไม่กรอก', () => {
        const testData = RegisterData.find(data => data.name === 'TSC114_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(NEXT_BUTTON).click();
        cy.get(Rceonumber).should('be.visible');
    });
    it('TSC118 ส่งไฟล์ .pdf ทุก fill', () => {
        const testData = RegisterData.find(data => data.name === 'TSC118_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        
        cy.get(File_one)
        .selectFile(testData.file_one, { force: true });
        cy.get(File_two)
        .selectFile(testData.file_two, { force: true });
        cy.get(File_three)
        .selectFile(testData.file_three, { force: true });
        cy.get(File_four)
        .selectFile(testData.file_four, { force: true });

        cy.get(SUBMIT_register).click();
        cy.get(Completed).should('be.visible');
        
    });
    it('TSC119 ส่งไฟล์ .docx ทุก fill', () => {
        const testData = RegisterData.find(data => data.name === 'TSC119_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        
        cy.get(File_one)
        .selectFile(testData.file_one, { force: true });
        cy.get(File_two)
        .selectFile(testData.file_two, { force: true });
        cy.get(File_three)
        .selectFile(testData.file_three, { force: true });
        cy.get(File_four)
        .selectFile(testData.file_four, { force: true });

        cy.get(SUBMIT_register).click();
        cy.get(Completed).should('be.visible');
        
    });
    it('TSC120 ส่งไฟล์ .txt ทุก fill', () => {
        const testData = RegisterData.find(data => data.name === 'TSC120_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        
        cy.get(File_one)
        .selectFile(testData.file_one, { force: true });
        cy.get(File_two)
        .selectFile(testData.file_two, { force: true });
        cy.get(File_three)
        .selectFile(testData.file_three, { force: true });
        cy.get(File_four)
        .selectFile(testData.file_four, { force: true });

        cy.get(SUBMIT_register).click();
        cy.get(Completed).should('be.visible');
        
    });
    it('TSC121 ส่งไฟล์ .csv ทุก fill', () => {
        const testData = RegisterData.find(data => data.name === 'TSC121_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        
        cy.get(File_one)
        .selectFile(testData.file_one, { force: true });
        cy.get(File_two)
        .selectFile(testData.file_two, { force: true });
        cy.get(File_three)
        .selectFile(testData.file_three, { force: true });
        cy.get(File_four)
        .selectFile(testData.file_four, { force: true });

        cy.get(SUBMIT_register).click();
        cy.get(Rupload).should('be.visible');
        
    });
    it('TSC122 ส่งไฟล์ .xlsx ทุก fill', () => {
        const testData = RegisterData.find(data => data.name === 'TSC122_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        
        cy.get(File_one)
        .selectFile(testData.file_one, { force: true });
        cy.get(File_two)
        .selectFile(testData.file_two, { force: true });
        cy.get(File_three)
        .selectFile(testData.file_three, { force: true });
        cy.get(File_four)
        .selectFile(testData.file_four, { force: true });

        cy.get(SUBMIT_register).click();
        cy.get(Rupload).should('be.visible');
        
    });
    it('TSC123 ไม่เลือก fill 4', () => {
        const testData = RegisterData.find(data => data.name === 'TSC123_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        
        cy.get(File_one)
        .selectFile(testData.file_one, { force: true });
        cy.get(File_two)
        .selectFile(testData.file_two, { force: true });
        cy.get(File_three)
        .selectFile(testData.file_three, { force: true });

        cy.get(SUBMIT_register).click();
        cy.get(Completed).should('be.visible');
        
    });
    it('TSC124 ไม่เลือก fill 3, 4', () => {
        const testData = RegisterData.find(data => data.name === 'TSC124_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        
        cy.get(File_one)
        .selectFile(testData.file_one, { force: true });
        cy.get(File_two)
        .selectFile(testData.file_two, { force: true });

        cy.get(SUBMIT_register).click();
        cy.get(Completed).should('be.visible');
        
    });
    it('TSC125 ส่งเลือก fill 2, 3, 4', () => {
        const testData = RegisterData.find(data => data.name === 'TSC125_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        
        cy.get(File_one)
        .selectFile(testData.file_one, { force: true });

        cy.get(SUBMIT_register).click();
        cy.get(Rupload).should('be.visible');
        
    });
    it('TSC126 ส่งเลือกทั้งหมด', () => {
        const testData = RegisterData.find(data => data.name === 'TSC126_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();

        cy.get(SUBMIT_register).click();
        cy.get(Rupload).should('be.visible');
        
    });
    it('TSC127 มากกว่า 10 mb', () => {
        const testData = RegisterData.find(data => data.name === 'TSC127_data');

        cy.get(COMPANY_INPUT)
        .clear()
        .type(testData.company)
        .should('have.value', testData.company);

        cy.get(NITINUMBER_INPUT)
        .clear()
        .type(testData.nitinumber)
        .should('have.value', testData.nitinumber);

        cy.get(BUSINESSTYPE_INPUT)
        .clear()
        .type(testData.Businesstype)
        .should('have.value', testData.Businesstype);

        cy.get(POSITIONCOMPANY_INPUT)
        .clear()
        .type(testData.Positioncompany)
        .should('have.value', testData.Positioncompany);

        cy.get(COMPANYPHONE_INPUT)
        .clear()
        .type(testData.companyphone)
        .should('have.value', testData.companyphone);

        cy.get(EMAIL_INPUT)
        .clear()
        .type(testData.email)
        .should('have.value', testData.email);

        cy.get(FNAME_LNAME_INPUT)
        .clear()
        .type(testData.fname_lname)
        .should('have.value', testData.fname_lname);

        cy.get(POSITION_INPUT)
        .clear()
        .type(testData.position)
        .should('have.value', testData.position);

        cy.get(IDNUMBER_INPUT)
        .clear()
        .type(testData.idnumber)
        .should('have.value', testData.idnumber);

        cy.get(CEONUMBER_INPUT)
        .clear()
        .type(testData.ceonumber)
        .should('have.value', testData.ceonumber);

        cy.get(NEXT_BUTTON).click();
        
        cy.get(File_one)
        .selectFile(testData.file_one, { force: true });
        cy.get(File_two)
        .selectFile(testData.file_two, { force: true });
        cy.get(File_three)
        .selectFile(testData.file_two, { force: true });
        cy.get(File_four)
        .selectFile(testData.file_two, { force: true });


        cy.get(SUBMIT_register).click();
        cy.get(Rupload).should('be.visible');
        
    });
});
