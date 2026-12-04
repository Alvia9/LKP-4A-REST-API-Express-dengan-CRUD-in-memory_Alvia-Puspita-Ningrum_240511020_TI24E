const express = require("express");
const c = require("../controllers/itemsController");
const { validateId } = require("../middleware/validate");

const router = express.Router();

router.param("id", validateId);

// PENTING: "/stats" harus SEBELUM "/:id", kalau tidak "stats" dianggap sebagai id
router.get("/stats", c.stats);

router.get("/", c.list);
router.get("/:id", c.getOne);
router.post("/", c.create);
router.put("/:id", c.update);
router.delete("/:id", c.remove);

module.exports = router;
