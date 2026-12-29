const router = require('express').Router();
const { ingest, types, updateGameSession } = require('../controllers/ingest.controller');

router.get('/', types);
router.patch('/game-sessions/:id', updateGameSession);
router.post('/:type', ingest);

module.exports = router;