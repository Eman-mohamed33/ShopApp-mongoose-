import { Router } from "express";
import { profile } from "./user.service.js";
const router = Router();

router.get("/:userId", profile);
export default router;