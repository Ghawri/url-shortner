const express = require('express');
const {HandleUser,HandleUserLogin} = require("../controllers/user")

const router = express.Router();

router.post('/',HandleUser)

router.post('/login',HandleUserLogin)

module.exports = router