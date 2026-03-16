import { Edit_data } from './Test_data/Edit_data.js';
import { EDIT_URL, COMPANY_Edit, NITINUMBER_Edit, BUSINESSTYPE_Edit, POSITIONCOMPANY_Edit, COMPANYPHONE_Edit
    , FNAME_LNAME_Edit, POSITION_Edit, CEONUMBER_Edit, SAVE_BUTTON, EDIT_Completed, 
    REcompany255, REfullname, REposition255, REposition,
    RSave,
    REnitinumber,
    REbusinesstype255,
    REcomaddress255,
    REcompanyphone,
    REceonumber,
    Profile_User,
    Background_User,
} from './Test_data/conn.js';

beforeEach(() => {
    cy.visit(EDIT_URL);
});

describe('Edit_profile', () => {
    it('EDD034 ชื่อบริษัท - ภาษาไทย', () => {
        const testData = Edit_data.find(data => data.name === 'EDD034_data');
        cy.get(COMPANY_Edit)
            .clear()
            .type(testData.company)
            .should('have.value', testData.company);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD036 ชื่อบริษัท - ภาษาอังกฤษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD036_data');
        cy.get(COMPANY_Edit)
            .clear()
            .type(testData.company)
            .should('have.value', testData.company);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD037 ชื่อบริษัท - ตัวเลข', () => {
        const testData = Edit_data.find(data => data.name === 'EDD037_data');
        cy.get(COMPANY_Edit)
            .clear()
            .type(testData.company)
            .should('have.value', testData.company);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD038 ชื่อบริษัท - ตัวอักษรพิเศษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD038_data');
        cy.get(COMPANY_Edit)
            .clear()
            .type(testData.company)
            .should('have.value', testData.company);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD039 ชื่อบริษัท - รวม', () => {
        const testData = Edit_data.find(data => data.name === 'EDD039_data');
        cy.get(COMPANY_Edit)
            .clear()
            .type(testData.company)
            .should('have.value', testData.company);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD040 ชื่อบริษัท - >255', () => {
        const testData = Edit_data.find(data => data.name === 'EDD040_data');
        cy.get(COMPANY_Edit)
            .clear()
            .type(testData.company)
            .should('have.value', testData.company);

        cy.get(SAVE_BUTTON).click();
        cy.get(REcompany255).should('be.visible');
    });
    it('EDD041 ชื่อบริษัท - ปล่อยว่าง', () => {
        const testData = Edit_data.find(data => data.name === 'EDD041_data');
        cy.get(COMPANY_Edit)
            .clear()

        cy.get(SAVE_BUTTON).click();
        cy.get(RSave).should('be.visible');
    });
//------------------------------------------------------------------------------------
    it('EDD042 เลขนิติ - ภาษาไทย', () => {
        const testData = Edit_data.find(data => data.name === 'EDD042_data');
        cy.get(NITINUMBER_Edit)
            .clear()
            .type(testData.nitinumber)
            .should('have.value', testData.nitinumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(REnitinumber).should('be.visible');
    });
    it('EDD044 เลขนิติ - ภาษาอังกฤษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD044_data');
        cy.get(NITINUMBER_Edit)
            .clear()
            .type(testData.nitinumber)
            .should('have.value', testData.nitinumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(REnitinumber).should('be.visible');
    });
    it('EDD045 เลขนิติ - ตัวเลข', () => {
        const testData = Edit_data.find(data => data.name === 'EDD045_data');
        cy.get(NITINUMBER_Edit)
            .clear()
            .type(testData.nitinumber)
            .should('have.value', testData.nitinumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD045 เลขนิติ - ตัวเลข', () => {
        const testData = Edit_data.find(data => data.name === 'EDD045_data');
        cy.get(NITINUMBER_Edit)
            .clear()
            .type(testData.nitinumber)
            .should('have.value', testData.nitinumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD046 เลขนิติ - ตัวอักษรพิเศษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD046_data');
        cy.get(NITINUMBER_Edit)
            .clear()
            .type(testData.nitinumber)
            .should('have.value', testData.nitinumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(REnitinumber).should('be.visible');
    });
    it('EDD047 เลขนิติ - รวม', () => {
        const testData = Edit_data.find(data => data.name === 'EDD047_data');
        cy.get(NITINUMBER_Edit)
            .clear()
            .type(testData.nitinumber)
            .should('have.value', testData.nitinumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(REnitinumber).should('be.visible');
    });
    it('EDD048 เลขนิติ - น้อยกว่า 12 ตัว', () => {
        const testData = Edit_data.find(data => data.name === 'EDD048_data');
        cy.get(NITINUMBER_Edit)
            .clear()
            .type(testData.nitinumber)
            .should('have.value', testData.nitinumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(REnitinumber).should('be.visible');
    });
    it('EDD049 เลขนิติ - มากกว่า 12', () => {
        const testData = Edit_data.find(data => data.name === 'EDD049_data');
        cy.get(NITINUMBER_Edit)
            .clear()
            .type(testData.nitinumber)
            .should('have.value', testData.nitinumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(REnitinumber).should('be.visible');
    });
    it('EDD050 เลขนิติ - ปล่อยว่าง', () => {
        const testData = Edit_data.find(data => data.name === 'EDD050_data');
        cy.get(NITINUMBER_Edit)
            .clear()

        cy.get(SAVE_BUTTON).click();
        cy.get(REnitinumber).should('be.visible');
    });
//------------------------------------------------------------------------------------
    it('EDD051 ประเภทกิจการ - ภาษาไทย', () => {
        const testData = Edit_data.find(data => data.name === 'EDD051_data');
        cy.get(BUSINESSTYPE_Edit)
            .clear()
            .type(testData.Businesstype)
            .should('have.value', testData.Businesstype);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD053 ประเภทกิจการ - ภาษาอังกฤษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD053_data');
        cy.get(BUSINESSTYPE_Edit)
            .clear()
            .type(testData.Businesstype)
            .should('have.value', testData.Businesstype);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD054 ประเภทกิจการ - ตัวเลข', () => {
        const testData = Edit_data.find(data => data.name === 'EDD054_data');
        cy.get(BUSINESSTYPE_Edit)
            .clear()
            .type(testData.Businesstype)
            .should('have.value', testData.Businesstype);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD055 ประเภทกิจการ - ตัวอักษรพิเศษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD055_data');
        cy.get(BUSINESSTYPE_Edit)
            .clear()
            .type(testData.Businesstype)
            .should('have.value', testData.Businesstype);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD056 ประเภทกิจการ - รวม', () => {
        const testData = Edit_data.find(data => data.name === 'EDD056_data');
        cy.get(BUSINESSTYPE_Edit)
            .clear()
            .type(testData.Businesstype)
            .should('have.value', testData.Businesstype);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD057 ประเภทกิจการ - >255', () => {
        const testData = Edit_data.find(data => data.name === 'EDD057_data');
        cy.get(BUSINESSTYPE_Edit)
            .clear()
            .type(testData.Businesstype)
            .should('have.value', testData.Businesstype);

        cy.get(SAVE_BUTTON).click();
        cy.get(REbusinesstype255).should('be.visible');
    });
    it('EDD058 ประเภทกิจการ - ปล่อยว่าง', () => {
        const testData = Edit_data.find(data => data.name === 'EDD058_data');
        cy.get(BUSINESSTYPE_Edit)
            .clear()

        cy.get(SAVE_BUTTON).click();
        cy.get(RSave).should('be.visible');
    });
//------------------------------------------------------------------------------------
    it('EDD059 ที่อยู่บริษัท - ภาษาไทย', () => {
        const testData = Edit_data.find(data => data.name === 'EDD059_data');
        cy.get(POSITIONCOMPANY_Edit)
            .clear()
            .type(testData.Positioncompany)
            .should('have.value', testData.Positioncompany);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD061 ที่อยู่บริษัท - ภาษาอังกฤษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD061_data');
        cy.get(POSITIONCOMPANY_Edit)
            .clear()
            .type(testData.Positioncompany)
            .should('have.value', testData.Positioncompany);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD062 ที่อยู่บริษัท - ตัวเลข', () => {
        const testData = Edit_data.find(data => data.name === 'EDD062_data');
        cy.get(POSITIONCOMPANY_Edit)
            .clear()
            .type(testData.Positioncompany)
            .should('have.value', testData.Positioncompany);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD063 ที่อยู่บริษัท - ตัวอักษรพิเศษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD063_data');
        cy.get(POSITIONCOMPANY_Edit)
            .clear()
            .type(testData.Positioncompany)
            .should('have.value', testData.Positioncompany);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD064 ที่อยู่บริษัท - รวม', () => {
        const testData = Edit_data.find(data => data.name === 'EDD064_data');
        cy.get(POSITIONCOMPANY_Edit)
            .clear()
            .type(testData.Positioncompany)
            .should('have.value', testData.Positioncompany);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD065 ที่อยู่บริษัท - >255', () => {
        const testData = Edit_data.find(data => data.name === 'EDD065_data');
        cy.get(POSITIONCOMPANY_Edit)
            .clear()
            .type(testData.Positioncompany)
            .should('have.value', testData.Positioncompany);

        cy.get(SAVE_BUTTON).click();
        cy.get(REcomaddress255).should('be.visible');
    });
    it('EDD066 ที่อยู่บริษัท - ปล่อยว่าง', () => {
        const testData = Edit_data.find(data => data.name === 'EDD066_data');
        cy.get(POSITIONCOMPANY_Edit)
            .clear()

        cy.get(SAVE_BUTTON).click();
        cy.get(RSave).should('be.visible');
    });
//------------------------------------------------------------------------------------
    it('EDD067 เบอร์บริษัท - ภาษาไทย', () => {
        const testData = Edit_data.find(data => data.name === 'EDD067_data');
        cy.get(COMPANYPHONE_Edit)
            .clear()
            .type(testData.companyphone)
            .should('have.value', testData.companyphone);

        cy.get(SAVE_BUTTON).click();
        cy.get(REcompanyphone).should('be.visible');
    });
    it('EDD069 เบอร์บริษัท - ภาษาอังกฤษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD069_data');
        cy.get(COMPANYPHONE_Edit)
            .clear()
            .type(testData.companyphone)
            .should('have.value', testData.companyphone);

        cy.get(SAVE_BUTTON).click();
        cy.get(REcompanyphone).should('be.visible');
    });
    it('EDD070 เบอร์บริษัท - ตัวเลข', () => {
        const testData = Edit_data.find(data => data.name === 'EDD070_data');
        cy.get(COMPANYPHONE_Edit)
            .clear()
            .type(testData.companyphone)
            .should('have.value', testData.companyphone);

        cy.get(SAVE_BUTTON).click();
        cy.get(CEONUMBER_Edit).should('be.visible');
    });
    it('EDD071 เบอร์บริษัท - ตัวอักษรพิเศษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD071_data');
        cy.get(COMPANYPHONE_Edit)
            .clear()
            .type(testData.companyphone)
            .should('have.value', testData.companyphone);

        cy.get(SAVE_BUTTON).click();
        cy.get(REcompanyphone).should('be.visible');
    });
    it('EDD072 เบอร์บริษัท - รวม', () => {
        const testData = Edit_data.find(data => data.name === 'EDD072_data');
        cy.get(COMPANYPHONE_Edit)
            .clear()
            .type(testData.companyphone)
            .should('have.value', testData.companyphone);

        cy.get(SAVE_BUTTON).click();
        cy.get(REcompanyphone).should('be.visible');
    });
    it('EDD073 เบอร์บริษัท - น้อยกว่า 10 ตัว', () => {
        const testData = Edit_data.find(data => data.name === 'EDD073_data');
        cy.get(COMPANYPHONE_Edit)
            .clear()
            .type(testData.companyphone)
            .should('have.value', testData.companyphone);

        cy.get(SAVE_BUTTON).click();
        cy.get(REcompanyphone).should('be.visible');
    });
    it('EDD074 เบอร์บริษัท - มากกว่า 10 ตัว', () => {
        const testData = Edit_data.find(data => data.name === 'EDD069_data');
        cy.get(COMPANYPHONE_Edit)
            .clear()
            .type(testData.companyphone)
            .should('have.value', testData.companyphone);

        cy.get(SAVE_BUTTON).click();
        cy.get(REcompanyphone).should('be.visible');
    });
    it('EDD075 เบอร์บริษัท - ปล่อยว่าง', () => {
        const testData = Edit_data.find(data => data.name === 'EDD075_data');
        cy.get(COMPANYPHONE_Edit)
            .clear()

        cy.get(SAVE_BUTTON).click();
        cy.get(RSave).should('be.visible');
    });
    it('EDD083 ชื่อ-นามสกุล - ภาษาไทย', () => {
        const testData = Edit_data.find(data => data.name === 'EDD083_data');
        cy.get(FNAME_LNAME_Edit)
            .clear()
            .type(testData.fname_lname)
            .should('have.value', testData.fname_lname);

        cy.get(SAVE_BUTTON).click();
        cy.get(CEONUMBER_Edit).should('be.visible');
    });
    it('EDD085 ชื่อ-นามสกุล - ภาษาอังกฤษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD085_data');
        cy.get(FNAME_LNAME_Edit)
            .clear()
            .type(testData.fname_lname)
            .should('have.value', testData.fname_lname);

        cy.get(SAVE_BUTTON).click();
        cy.get(CEONUMBER_Edit).should('be.visible');
    });
    it('EDD086 ชื่อ-นามสกุล - ตัวเลข', () => {
        const testData = Edit_data.find(data => data.name === 'EDD086_data');
        cy.get(FNAME_LNAME_Edit)
            .clear()
            .type(testData.fname_lname)
            .should('have.value', testData.fname_lname);

        cy.get(SAVE_BUTTON).click();
        cy.get(REfullname).should('be.visible');
    });
    it('EDD087 ชื่อ-นามสกุล - ตัวอักษรพิเศษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD087_data');
        cy.get(FNAME_LNAME_Edit)
            .clear()
            .type(testData.fname_lname)
            .should('have.value', testData.fname_lname);

        cy.get(SAVE_BUTTON).click();
        cy.get(REfullname).should('be.visible');
    });
    it('EDD088 ชื่อ-นามสกุล - รวม', () => {
        const testData = Edit_data.find(data => data.name === 'EDD088_data');
        cy.get(FNAME_LNAME_Edit)
            .clear()
            .type(testData.fname_lname)
            .should('have.value', testData.fname_lname);

        cy.get(SAVE_BUTTON).click();
        cy.get(REfullname).should('be.visible');
    });
    it('EDD089 ชื่อ-นามสกุล - ช่องว่าง', () => {
        const testData = Edit_data.find(data => data.name === 'EDD089_data');
        cy.get(FNAME_LNAME_Edit)
            .clear()
            .type(testData.fname_lname)
            .should('have.value', testData.fname_lname);

        cy.get(SAVE_BUTTON).click();
        cy.get(REfullname).should('be.visible');
    });
    it('EDD090 ชื่อ-นามสกุล -  >255', () => {
        const testData = Edit_data.find(data => data.name === 'EDD090_data');
        cy.get(FNAME_LNAME_Edit)
            .clear()
            .type(testData.fname_lname)
            .should('have.value', testData.fname_lname);

        cy.get(SAVE_BUTTON).click();
        cy.get(REfullname).should('be.visible');
    });
    it('EDD091 ชื่อ-นามสกุล - ปล่อยว่าง', () => {
        const testData = Edit_data.find(data => data.name === 'EDD091_data');
        cy.get(FNAME_LNAME_Edit)
            .clear()

        cy.get(SAVE_BUTTON).click();
        cy.get(REfullname).should('be.visible');
    });
    it('EDD101 ตำแหน่ง - ภาษาไทย', () => {
        const testData = Edit_data.find(data => data.name === 'EDD101_data');
        cy.get(POSITION_Edit)
            .clear()
            .type(testData.position)
            .should('have.value', testData.position);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD103 ตำแหน่ง - ภาษาอังกฤษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD103_data');
        cy.get(POSITION_Edit)
            .clear()
            .type(testData.position)
            .should('have.value', testData.position);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD104 ตำแหน่ง - ตัวเลข', () => {
        const testData = Edit_data.find(data => data.name === 'EDD104_data');
        cy.get(POSITION_Edit)
            .clear()
            .type(testData.position)
            .should('have.value', testData.position);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD105 ตำแหน่ง - ตัวอักษรพิเศษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD105_data');
        cy.get(POSITION_Edit)
            .clear()
            .type(testData.position)
            .should('have.value', testData.position);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD106 ตำแหน่ง - รวม', () => {
        const testData = Edit_data.find(data => data.name === 'EDD106_data');
        cy.get(POSITION_Edit)
            .clear()
            .type(testData.position)
            .should('have.value', testData.position);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD107 ตำแหน่ง - >255', () => {
        const testData = Edit_data.find(data => data.name === 'EDD107_data');
        cy.get(POSITION_Edit)
            .clear()
            .type(testData.position)
            .should('have.value', testData.position);

        cy.get(SAVE_BUTTON).click();
        cy.get(REposition255).should('be.visible');
    });
    it('EDD108 ตำแหน่ง - ปล่อยว่าง', () => {
        const testData = Edit_data.find(data => data.name === 'EDD108_data');
        cy.get(POSITION_Edit)
            .clear()

        cy.get(SAVE_BUTTON).click();
        cy.get(REposition).should('be.visible');
    });
    it('EDD109 เบอร์ผู้มีอำนาจ - ภาษาไทย', () => {
        const testData = Edit_data.find(data => data.name === 'EDD109_data');
        cy.get(CEONUMBER_Edit)
            .clear()
            .type(testData.ceonumber)
            .should('have.value', testData.ceonumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(REceonumber).should('be.visible');
    });
    it('EDD111 เบอร์ผู้มีอำนาจ - ภาษาอังกฤษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD111_data');
        cy.get(CEONUMBER_Edit)
            .clear()
            .type(testData.ceonumber)
            .should('have.value', testData.ceonumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(REceonumber).should('be.visible');
    });
    it('EDD112 เบอร์ผู้มีอำนาจ - ตัวเลข', () => {
        const testData = Edit_data.find(data => data.name === 'EDD112_data');
        cy.get(CEONUMBER_Edit)
            .clear()
            .type(testData.ceonumber)
            .should('have.value', testData.ceonumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('EDD113 เบอร์ผู้มีอำนาจ - ตัวอักษรพิเศษ', () => {
        const testData = Edit_data.find(data => data.name === 'EDD113_data');
        cy.get(CEONUMBER_Edit)
            .clear()
            .type(testData.ceonumber)
            .should('have.value', testData.ceonumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(REceonumber).should('be.visible');
    });
    it('EDD114 เบอร์ผู้มีอำนาจ - รวม', () => {
        const testData = Edit_data.find(data => data.name === 'EDD114_data');
        cy.get(CEONUMBER_Edit)
            .clear()
            .type(testData.ceonumber)
            .should('have.value', testData.ceonumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(REceonumber).should('be.visible');
    });
    it('EDD115 เบอร์ผู้มีอำนาจ - น้อยกว่า 10 ตัวอักษร', () => {
        const testData = Edit_data.find(data => data.name === 'EDD115_data');
        cy.get(CEONUMBER_Edit)
            .clear()
            .type(testData.ceonumber)
            .should('have.value', testData.ceonumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(REceonumber).should('be.visible');
    });
    it('EDD116 เบอร์ผู้มีอำนาจ - มากกว่า 10 ตัวอักษร', () => {
        const testData = Edit_data.find(data => data.name === 'EDD116_data');
        cy.get(CEONUMBER_Edit)
            .clear()
            .type(testData.ceonumber)
            .should('have.value', testData.ceonumber);

        cy.get(SAVE_BUTTON).click();
        cy.get(REceonumber).should('be.visible');
    });
    it('EDD117 เบอร์ผู้มีอำนาจ - ปล่อยว่าง', () => {
        const testData = Edit_data.find(data => data.name === 'EDD117_data');
        cy.get(CEONUMBER_Edit)
            .clear()

        cy.get(SAVE_BUTTON).click();
        cy.get(RSave).should('be.visible');
    });
//----------------------------------------------------------------------------------------------------------------
    it('TSC150 โปรไฟล์ - .png', () => {
        const testData = Edit_data.find(data => data.name === 'TSC150_data');

        cy.get(Profile_User)
        .selectFile(testData.images, { force: true });
        

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('TSC151 โปรไฟล์ - .jpg', () => {
        const testData = Edit_data.find(data => data.name === 'TSC151_data');

        cy.get(Profile_User)
        .selectFile(testData.images, { force: true });
        

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('TSC152 โปรไฟล์ - .jpeg', () => {
        const testData = Edit_data.find(data => data.name === 'TSC152_data');

        cy.get(Profile_User)
        .selectFile(testData.images, { force: true });
        

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('TSC153 โปรไฟล์ - .heic', () => {
        const testData = Edit_data.find(data => data.name === 'TSC153_data');

        cy.get(Profile_User)
        .selectFile(testData.images, { force: true });
        

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('TSC154 โปรไฟล์พื้นหลัง - .png', () => {
        const testData = Edit_data.find(data => data.name === 'TSC154_data');

        cy.get(Background_User)
        .selectFile(testData.images, { force: true });
        

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('TSC155 โปรไฟล์พื้นหลัง - .jpeg', () => {
        const testData = Edit_data.find(data => data.name === 'TSC155_data');

        cy.get(Background_User)
        .selectFile(testData.images, { force: true });
        

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('TSC156 โปรไฟล์พื้นหลัง - .jpg', () => {
        const testData = Edit_data.find(data => data.name === 'TSC156_data');

        cy.get(Background_User)
        .selectFile(testData.images, { force: true });
        

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
    it('TSC157 โปรไฟล์พื้นหลัง - .heic', () => {
        const testData = Edit_data.find(data => data.name === 'TSC157_data');

        cy.get(Background_User)
        .selectFile(testData.images, { force: true });
        

        cy.get(SAVE_BUTTON).click();
        cy.get(EDIT_Completed).should('be.visible');
    });
});