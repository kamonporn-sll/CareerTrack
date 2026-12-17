/**
 * CareerTrack - Job Application Tracker Web App
 * ใช้กับ Google Sheets เดิมที่มีชีตชื่อ Applications
 * IMPORTANT: ไม่มีการล้างข้อมูลเดิมในฟังก์ชันนี้
 */

const CONFIG = {
  applicationsSheet: 'Applications',
  headers: [
    'บริษัท',
    'ประเภทธุรกิจ / บริษัททำเกี่ยวกับอะไร',
    'ตำแหน่งที่สมัคร',
    'เงินเดือนที่ประกาศ',
    'เงินเดือนที่คาดหวัง',
    'สวัสดิการ',
    'สถานที่ทำงาน',
    'รูปแบบการทำงาน',
    'ลิงก์ประกาศงาน',
    'แหล่งที่พบงาน',
    'วันที่สมัคร',
    'สถานะการสมัคร',
    'วันที่ต้องติดตามผล',
    'ผู้ติดต่อ / HR',
    'วันที่สัมภาษณ์',
    'ผลการสมัคร',
    'หมายเหตุ / สิ่งที่ต้องเตรียม'
  ],
  statuses: [
    'ยังไม่สมัคร', 'ส่งใบสมัครแล้ว', 'HR ติดต่อแล้ว', 'นัดสัมภาษณ์',
    'สัมภาษณ์แล้ว', 'รอผล', 'ได้รับข้อเสนอ', 'ปฏิเสธ', 'ถอนใบสมัคร'
  ],
  workModes: ['On-site', 'Hybrid', 'Remote', 'ไม่ระบุ'],
  sources: ['LinkedIn', 'JobsDB', 'JobThai', 'เว็บไซต์บริษัท', 'Facebook', 'เพื่อนแนะนำ', 'อื่น ๆ']
};

/** แสดงหน้าเว็บไซต์ */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('CareerTrack | Job Application Tracker')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** ดึงข้อมูลเริ่มต้นสำหรับ Dashboard และตาราง */
function getInitialData() {
  const sheet = getApplicationsSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { applications: [], statuses: CONFIG.statuses, workModes: CONFIG.workModes, sources: CONFIG.sources };

  const values = sheet.getRange(2, 1, lastRow - 1, CONFIG.headers.length).getValues();
  const applications = values
    .map((row, index) => ({ rowNumber: index + 2, values: row.map(normalizeValue_) }))
    .filter(item => item.values.some(v => v !== ''));

  return {
    applications: applications,
    statuses: CONFIG.statuses,
    workModes: CONFIG.workModes,
    sources: CONFIG.sources
  };
}

/** เพิ่มหรือแก้ไขรายการสมัครงาน */
function saveApplication(payload) {
  if (!payload || !Array.isArray(payload.values) || payload.values.length !== CONFIG.headers.length) {
    throw new Error('ข้อมูลไม่ครบหรือรูปแบบไม่ถูกต้อง');
  }

  const sheet = getApplicationsSheet_();
  const row = payload.values.map((value, index) => {
    if ([10, 12, 14].includes(index) && value) {
      const date = new Date(String(value) + 'T00:00:00');
      if (isNaN(date.getTime())) throw new Error('รูปแบบวันที่ไม่ถูกต้อง');
      return date;
    }
    return value == null ? '' : String(value).trim();
  });

  if (payload.rowNumber) {
    const rowNumber = Number(payload.rowNumber);
    if (!Number.isInteger(rowNumber) || rowNumber < 2 || rowNumber > sheet.getLastRow()) {
      throw new Error('ไม่พบรายการที่ต้องการแก้ไข กรุณารีเฟรชหน้าเว็บ');
    }
    sheet.getRange(rowNumber, 1, 1, CONFIG.headers.length).setValues([row]);
  } else {
    sheet.appendRow(row);
  }

  return getInitialData();
}

/** ลบรายการตามหมายเลขแถว */
function deleteApplication(rowNumber) {
  const sheet = getApplicationsSheet_();
  const row = Number(rowNumber);
  if (!Number.isInteger(row) || row < 2 || row > sheet.getLastRow()) {
    throw new Error('ไม่พบรายการที่ต้องการลบ กรุณารีเฟรชหน้าเว็บ');
  }
  sheet.deleteRow(row);
  return getInitialData();
}

/** ตรวจสอบ/เตรียมชีตโดยไม่ล้างข้อมูล */
function getApplicationsSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.applicationsSheet);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.applicationsSheet);
    sheet.getRange(1, 1, 1, CONFIG.headers.length).setValues([CONFIG.headers]);
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, CONFIG.headers.length).setValues([CONFIG.headers]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function normalizeValue_(value) {
  if (value instanceof Date) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  }
  return value == null ? '' : String(value);
}
