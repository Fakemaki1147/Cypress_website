const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/reports', // โฟลเดอร์เก็บ JSON
      reportFilename: 'mochawesome-report', // ชื่อไฟล์
      overwrite: false, // ไม่เขียนทับ report เก่า
      html: true, // ปิด HTML ชั่วคราว (ใช้ marge สร้าง)
      json: true, // สร้าง JSON
      charts: true, // เปิดกราฟ
      embeddedScreenshots: true, // รวม screenshot
      inlineAssets: true // รวม CSS/JS ใน HTML
    }
  }
});

// const { defineConfig } = require("cypress");

// module.exports = defineConfig({
//   e2e: {
//     setupNodeEvents(on, config) {
//       // implement node event listeners here
//     },
//   },
// });
