import { Changepwd_data } from '../e2e/Test_data/Changepwd_data.js';
import { ChangePassword_URL,
         Coldpwd,
         Cnewpwd,
         Cconfirmpwd,
         Csave,
         CCompleted,
         Roldpwd,
         RCpwd,
         Rconfirmpwd,
         RCfill
} from '../e2e/Test_data/conn.js';

beforeEach(() => {
    cy.visit(ChangePassword_URL);
    cy.get('body').should('be.visible');
});

describe('Changepwd_page', () => {
    it('TSC163 - เปลี่ยนรหัสผ่านถูกต้องทุกอย่าง', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC163');

        cy.get(Coldpwd)
            .clear()
            .type(testData.oldpwd)
            .should('have.value', testData.oldpwd);

        cy.get(Cnewpwd)
            .clear()
            .type(testData.newpwd)
            .should('have.value', testData.newpwd);

        cy.get(Cconfirmpwd)
            .clear()
            .type(testData.confirmpwd)
            .should('have.value', testData.confirmpwd);

        cy.get(Csave).click();
        cy.get(CCompleted, { timeout: 10000 }).should('be.visible');
    });
    it('TSC164 - oldpassword - ไม่ถูกต้อง', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC164');

        cy.get(Coldpwd)
            .clear()
            .type(testData.oldpwd)
            .should('have.value', testData.oldpwd);

        cy.get(Cnewpwd)
            .clear()
            .type(testData.newpwd)
            .should('have.value', testData.newpwd);

        cy.get(Cconfirmpwd)
            .clear()
            .type(testData.confirmpwd)
            .should('have.value', testData.confirmpwd);

        cy.get(Csave).click();
        cy.get(Roldpwd, { timeout: 10000 }).should('be.visible');
    });
    it('TSC165 newpassword - ภาษาไทย', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC165');

        cy.get(Coldpwd)
            .clear()
            .type(testData.oldpwd)
            .should('have.value', testData.oldpwd);

        cy.get(Cnewpwd)
            .clear()
            .type(testData.newpwd)
            .should('have.value', testData.newpwd);

        cy.get(Cconfirmpwd)
            .clear()
            .type(testData.confirmpwd)
            .should('have.value', testData.confirmpwd);

        cy.get(Csave).click();
        cy.get(RCpwd, { timeout: 10000 }).should('be.visible');
    });
    it('TSC167 newpassword - ภาษาอังกฤษ', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC167');

        cy.get(Coldpwd)
            .clear()
            .type(testData.oldpwd)
            .should('have.value', testData.oldpwd);

        cy.get(Cnewpwd)
            .clear()
            .type(testData.newpwd)
            .should('have.value', testData.newpwd);

        cy.get(Cconfirmpwd)
            .clear()
            .type(testData.confirmpwd)
            .should('have.value', testData.confirmpwd);

        cy.get(Csave).click();
        cy.get(RCpwd, { timeout: 10000 }).should('be.visible');
    });
    it('TSC168 newpassword - ตัวเลข', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC168');

        cy.get(Coldpwd)
            .clear()
            .type(testData.oldpwd)
            .should('have.value', testData.oldpwd);

        cy.get(Cnewpwd)
            .clear()
            .type(testData.newpwd)
            .should('have.value', testData.newpwd);

        cy.get(Cconfirmpwd)
            .clear()
            .type(testData.confirmpwd)
            .should('have.value', testData.confirmpwd);

        cy.get(Csave).click();
        cy.get(RCpwd, { timeout: 10000 }).should('be.visible');
    });
    it('TSC169 newpassword - ตัวอักษรพิเศษ', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC169');

        cy.get(Coldpwd)
            .clear()
            .type(testData.oldpwd)
            .should('have.value', testData.oldpwd);

        cy.get(Cnewpwd)
            .clear()
            .type(testData.newpwd)
            .should('have.value', testData.newpwd);

        cy.get(Cconfirmpwd)
            .clear()
            .type(testData.confirmpwd)
            .should('have.value', testData.confirmpwd);

        cy.get(Csave).click();
        cy.get(RCpwd, { timeout: 10000 }).should('be.visible');
    });
    it('TSC170 newpassword - รวม (ไม่มีภาษาไทย)', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC170');

        cy.get(Coldpwd)
            .clear()
            .type(testData.oldpwd)
            .should('have.value', testData.oldpwd);

        cy.get(Cnewpwd)
            .clear()
            .type(testData.newpwd)
            .should('have.value', testData.newpwd);

        cy.get(Cconfirmpwd)
            .clear()
            .type(testData.confirmpwd)
            .should('have.value', testData.confirmpwd);

        cy.get(Csave).click();
        cy.get(CCompleted, { timeout: 10000 }).should('be.visible');
    });
    it('TSC171 newpassword - น้อยกว่า 8 ตัวอักษร', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC171');

        cy.get(Coldpwd)
            .clear()
            .type(testData.oldpwd)
            .should('have.value', testData.oldpwd);

        cy.get(Cnewpwd)
            .clear()
            .type(testData.newpwd)
            .should('have.value', testData.newpwd);

        cy.get(Cconfirmpwd)
            .clear()
            .type(testData.confirmpwd)
            .should('have.value', testData.confirmpwd);

        cy.get(Csave).click();
        cy.get(RCpwd, { timeout: 10000 }).should('be.visible');
    });
    it('TSC172 newpassword - มากกว่า 64 ตัวอักษร', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC172');

        cy.get(Coldpwd)
            .clear()
            .type(testData.oldpwd)
            .should('have.value', testData.oldpwd);

        cy.get(Cnewpwd)
            .clear()
            .type(testData.newpwd)
            .should('have.value', testData.newpwd);

        cy.get(Cconfirmpwd)
            .clear()
            .type(testData.confirmpwd)
            .should('have.value', testData.confirmpwd);

        cy.get(Csave).click();
        cy.get(RCpwd, { timeout: 10000 }).should('be.visible');
    });
    it('TSC173 newpassword - ยืนยันรหัสผ่านไม่ถูกต้อง', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC173');

        cy.get(Coldpwd)
            .clear()
            .type(testData.oldpwd)
            .should('have.value', testData.oldpwd);

        cy.get(Cnewpwd)
            .clear()
            .type(testData.newpwd)
            .should('have.value', testData.newpwd);

        cy.get(Cconfirmpwd)
            .clear()
            .type(testData.confirmpwd)
            .should('have.value', testData.confirmpwd);

        cy.get(Csave).click();
        cy.get(Rconfirmpwd, { timeout: 10000 }).should('be.visible');
    });
    it('TSC174 newpassword - รหัสผ่านใหม่ซ้ำกับรหัสผ่านเดิม', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC174');

        cy.get(Coldpwd)
            .clear()
            .type(testData.oldpwd)
            .should('have.value', testData.oldpwd);

        cy.get(Cnewpwd)
            .clear()
            .type(testData.newpwd)
            .should('have.value', testData.newpwd);

        cy.get(Cconfirmpwd)
            .clear()
            .type(testData.confirmpwd)
            .should('have.value', testData.confirmpwd);

        cy.get(Csave).click();
        cy.get(RCpwd, { timeout: 10000 }).should('be.visible');
    });
    it('TSC175 oldpassword - ไม่กรอก', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC175');

        cy.get(Coldpwd)
            .clear()

        cy.get(Cnewpwd)
            .clear()
            .type(testData.newpwd)
            .should('have.value', testData.newpwd);

        cy.get(Cconfirmpwd)
            .clear()
            .type(testData.confirmpwd)
            .should('have.value', testData.confirmpwd);

        cy.get(Csave).click();
        cy.get(RCfill, { timeout: 10000 }).should('be.visible');
    });
    it('TSC176 newpassword - ไม่กรอก', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC176');

        cy.get(Coldpwd)
            .clear()
            .type(testData.oldpwd)
            .should('have.value', testData.oldpwd);

        cy.get(Cnewpwd)
            .clear()

        cy.get(Cconfirmpwd)
            .clear()
            .type(testData.confirmpwd)
            .should('have.value', testData.confirmpwd);

        cy.get(Csave).click();
        cy.get(RCfill, { timeout: 10000 }).should('be.visible');
    });
    it('TSC177 oldpassword - ไม่กรอก', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC177');

        cy.get(Coldpwd)
            .clear()
            .type(testData.oldpwd)
            .should('have.value', testData.oldpwd);

        cy.get(Cnewpwd)
            .clear()
            .type(testData.newpwd)
            .should('have.value', testData.newpwd);

        cy.get(Cconfirmpwd)
            .clear()
            
        cy.get(Csave).click();
        cy.get(RCfill, { timeout: 10000 }).should('be.visible');
    });
    it('TSC178 ไม่กรอกทุก fill', () => {
        const testData = Changepwd_data.find(data => data.name === 'TSC178');

        cy.get(Coldpwd)
            .clear()

        cy.get(Cnewpwd)
            .clear()

        cy.get(Cconfirmpwd)
            .clear()

        cy.get(Csave).click();
        cy.get(RCpwd, { timeout: 10000 }).should('be.visible');
    });
});