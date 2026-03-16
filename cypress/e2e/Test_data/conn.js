//connect
const LOGIN_URL = 'https://www.saucedemo.com/v1/index.html';
const INVENTORY_URL = 'https://www.saucedemo.com/v1/inventory.html';
const REGISTER_URL = 'http://127.0.0.1:8080/Webtest_register.html';
const EDIT_URL = 'http://127.0.0.1:8080/Edit_profile.html';
const ChangePassword_URL = 'http://127.0.0.1:8080//Change_pwd.html';

//Next page
const HOME_URL = '/Webtest_register';

//login page
const USERNAME_INPUT = 'input[name="user-name"]';
const PASSWORD_INPUT = 'input[name="password"]';
const SUBMIT_BUTTON = 'input[type="submit"]';
const ERROR_BUTTON = '[data-test="error"]';

//Forgot password page

//Register page
const COMPANY_INPUT = 'input[name="companyName"]';                //ชื่อบริษัท
const NITINUMBER_INPUT = 'input[name="regNumber"]';          //เลขที่นิติบุคคล
const BUSINESSTYPE_INPUT = 'input[name="businessType"]';      //ประเภทกิจการ
const POSITIONCOMPANY_INPUT = 'textarea[name="companyAddress"]'; //ที่ตั้งบริษัท
const COMPANYPHONE_INPUT = 'input[name="orgPhone"]';      //เบอร์โทรศัพท์บริษัท
const EMAIL_INPUT = 'input[name="email"]';                    //อีเมลบริษัท
const FNAME_LNAME_INPUT = 'input[name="fullName"]';        //ชื่อ-นามสกุล
const IDNUMBER_INPUT = 'input[name="idNumber"]';              //เลขบัตรประชาชน
const POSITION_INPUT = 'input[name="position"]';              //ตำแหน่ง
const CEONUMBER_INPUT = 'input[name="signatoryPhone"]';            //เบอร์โทรศัพท์ผู้มีอำนาจ
const NEXT_BUTTON = '#nextButton';
const REGISTER_ERROR_BUTTON = '#errorMessage';        
//resBug
const Rnitinumber = '#regNumberError'; 
const Rcompanyphone = '#orgPhoneError'; 
const Ridnumber = '#idNumberError';
const Rceonumber = '#signatoryPhoneError';
const Rcompany255 = '#companyNameError';
const Rbusinesstype255 = '#businessTypeError';
const Rcomaddress255 = '#companyAddressError';
const Remail255 = '#emailError';
const Rfullname255 = '#fullNameError';
const Rposition255 = '#positionError';
//text ยังไม่ได้ใช้
const Text_numeric12 = 'Must be numeric and 12'; 
const Text_numeric10 = 'Must be numeric and 10'; 
const Text_numeric13 = 'Must be numeric and 13'; 
//registerpage2
const File_one = '#companyPhoto'; 
const File_two = '#legalCert'; 
const File_three = '#additionalDoc'; 
const File_four = '#idProof'; 
const SUBMIT_register = '#submitButton';
const Rupload = '#fileErrorMessage';
const Completed = '#page3';
//--------------------------------------------------------------------------------
//Edit องค์กร
const COMPANY_Edit = 'input[name="companyName"]';                //ชื่อบริษัท
const NITINUMBER_Edit = 'input[name="regNumber"]';          //เลขที่นิติบุคคล
const BUSINESSTYPE_Edit = 'input[name="businessType"]';      //ประเภทกิจการ
const POSITIONCOMPANY_Edit = 'textarea[name="companyAddress"]'; //ที่ตั้งบริษัท
const COMPANYPHONE_Edit = 'input[name="orgPhone"]';      //เบอร์โทรศัพท์บริษัท                   //อีเมลบริษัท
const FNAME_LNAME_Edit = 'input[name="fullName"]';        //ชื่อ-นามสกุล            //เลขบัตรประชาชน
const POSITION_Edit = 'input[name="position"]';              //ตำแหน่ง
const CEONUMBER_Edit = 'input[name="signatoryPhone"]';            //เบอร์โทรศัพท์ผู้มีอำนาจ
const SAVE_BUTTON = '#saveButton';
const Profile_User = 'input[name="profilePicture"]';
const Background_User = 'input[name="backgroundImage"]';
//Rerror Editpro
const REcompany255 = '#companyNameError';
const REbusinesstype255 = '#businessTypeError';
const REcomaddress255 = '#companyAddressError';
const REfullname255 = '#fullNameError';
const REposition255 = '#positionError';
const REnitinumber = '#regNumberError'; 
const REcompanyphone = '#orgPhoneError'; 
const REidnumber = '#idNumberError';
const REfullname = '#fullNameError';
const REceonumber = '#signatoryPhoneError';  
const REposition = '#positionError';     
const RSave = '#errorMessage';  //กรอกข้อความไม่ครบ
//completed
const EDIT_Completed = '#modalMessage';


//ChangePassword
const Coldpwd = 'input[name="oldPassword"]';
const Cnewpwd = 'input[name="newPassword"]';
const Cconfirmpwd = 'input[name="confirmPassword"]';
const Csave = '#saveButton';
const CCompleted = '#modalMessage';
//Rchangepwd
const RCfill = '#errorMessage';
const RCpwd = '#newPasswordError';
const Roldpwd = '#'; //รหัสผ่านปัจจุบันไม่ถูกต้อง
const Rconfirmpwd = '#confirmPasswordError';
//--------------------------------------------------------------------------------
//Login page
export { LOGIN_URL, USERNAME_INPUT, PASSWORD_INPUT, SUBMIT_BUTTON, INVENTORY_URL, ERROR_BUTTON
       , REGISTER_URL
 };

//Register page
export { COMPANY_INPUT, NITINUMBER_INPUT, BUSINESSTYPE_INPUT, POSITIONCOMPANY_INPUT, COMPANYPHONE_INPUT, EMAIL_INPUT
       , FNAME_LNAME_INPUT, IDNUMBER_INPUT, POSITION_INPUT, CEONUMBER_INPUT
       , NEXT_BUTTON, REGISTER_ERROR_BUTTON, Text_numeric12, Rnitinumber, Rcompanyphone , Ridnumber , Rceonumber 
       , Text_numeric10, Text_numeric13, Rcompany255, Rbusinesstype255, Rcomaddress255, Remail255, Rfullname255
       , Rposition255,HOME_URL, File_one, File_two, File_three, File_four, SUBMIT_register, Completed, Rupload
};

//edit page
export {
       EDIT_URL, COMPANY_Edit, NITINUMBER_Edit, BUSINESSTYPE_Edit, POSITIONCOMPANY_Edit, COMPANYPHONE_Edit
       , FNAME_LNAME_Edit, POSITION_Edit, CEONUMBER_Edit, SAVE_BUTTON, EDIT_Completed, REcompany255, REbusinesstype255
       , REcomaddress255, REfullname255, REposition255, REnitinumber, REcompanyphone , REidnumber , REceonumber , RSave
       , REfullname, REposition, Profile_User, Background_User
};

//ChangePassword
export {
       ChangePassword_URL, Coldpwd, Cnewpwd, Cconfirmpwd, Csave, RCfill, RCpwd, CCompleted, Roldpwd, Rconfirmpwd
};