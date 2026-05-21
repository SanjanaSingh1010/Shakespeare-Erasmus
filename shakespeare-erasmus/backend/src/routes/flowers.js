const express = require('express');
const router = express.Router();
const flowerController = require('../controllers/flowerController');

router.post('/', flowerController.plantFlower);
router.get('/', flowerController.getAllFlowers);
router.get('/search', flowerController.searchFlowers);
router.get('/stats', flowerController.getStats);
router.get('/:id', flowerController.getFlowerById);
router.put('/:id/like', flowerController.likeFlower);
router.delete('/:id', flowerController.deleteFlower);

module.exports = router;
