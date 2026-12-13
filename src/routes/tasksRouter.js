const express = require('express');
const router = express.Router();
const tasksController = require('../controllers/tasksControllers');

router.get('/', tasksController.getAll);
router.get('/add', tasksController.getAddForm);
router.post('/add', tasksController.postAdd);
router.get('/edit/:id', tasksController.getEditForm);
router.post('/edit/:id', tasksController.postEdit);
router.post('/delete/:id', tasksController.deleteTask);

module.exports = router;
