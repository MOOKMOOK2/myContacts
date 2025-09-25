import express from "express";
const router = express.Router();
import contactController from "../controllers/contactController.js";

router.route("/")
    .get(contactController.getAllContacts)
    .post(contactController.createContact);

router.route("/:id")
    .get(contactController.viewContact_id)
    .put(contactController.updateContact_id)
    .delete(contactController.deleteContact_id);

export default router;