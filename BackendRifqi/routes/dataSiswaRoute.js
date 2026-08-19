const express = require('express');
const router = express.Router();
const dataSiswaController = require('../controllers/dataSiswaController');

router.get('/', dataSiswaController.getAll);
router.post('/', dataSiswaController.create);
router.put('/:kode', dataSiswaController.update);
router.delete('/:kode', dataSiswaController.remove);

module.exports = router;