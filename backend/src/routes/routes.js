const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');
const attendanceController = require('../controllers/attendanceController');
const holidayController = require('../controllers/holidayController');
const karchiController = require('../controllers/karchiController');

router.get('/employees', employeeController.getAllEmployees);
router.post('/employees', employeeController.addEmployee);
router.put('/employees/:id', employeeController.updateEmployee);
router.delete('/employees/:id', employeeController.deleteEmployee);

router.post('/attendance/punch', attendanceController.punchAttendance);
router.get('/attendance/date/:date', attendanceController.getAttendanceByDate);
router.get('/attendance/summary', attendanceController.getMonthlySummary);
router.get('/attendance/daily-report/:employeeId', attendanceController.getDailyReport);

router.get('/holidays', holidayController.getAllHolidays);
router.post('/holidays', holidayController.addHoliday);
router.delete('/holidays/:id', holidayController.deleteHoliday);

router.post('/karchi', karchiController.saveKarchi);
router.get('/karchi/:month', karchiController.getKarchiByMonth);

module.exports = router;
