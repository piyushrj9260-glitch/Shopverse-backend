const router = require("express").Router();
const controller = require("../controllers/product.controller");
const { protect, authorize } = require("../middleware/auth.middleware");

router.get("/", controller.listProducts);
router.get("/:id", controller.getProduct);
router.post("/", protect, authorize("admin"), controller.createProduct);
router.patch("/:id", protect, authorize("admin"), controller.updateProduct);
router.delete("/:id", protect, authorize("admin"), controller.deleteProduct);

module.exports = router;
