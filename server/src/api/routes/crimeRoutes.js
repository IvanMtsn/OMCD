import express from 'express';
import * as controller from '../../controller/crimeController.js';

const router = express.Router();

router.get('/', controller.getCriminals);
router.post('/add', controller.addCriminal);
router.delete('/:id', controller.removeCriminal);

export default router;
