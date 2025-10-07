import express from 'express'
import { urlget, urlRegister } from '../controlers/controlers.js'

const router=express.Router()
router.post('/url/register',urlRegister)
router.get('/url/getOne/:id',urlget)
export default router