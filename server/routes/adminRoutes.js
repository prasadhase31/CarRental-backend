import express from "express";
import { protect } from "../middleware/auth.js";
import { addCar,changeRoleToAdmin,getAdminCars,toggleCarAvailability,deleteCar,getDashboardData,updateUserImage} from "../controllers/adminController.js";
import upload from "../middleware/multer.js";


const adminRouter=express.Router();

adminRouter.post('/change-role-to-admin',protect,changeRoleToAdmin);
adminRouter.post('/add-car',protect,upload.single("image"),addCar);
adminRouter.get('/cars',protect,getAdminCars);
adminRouter.post('/toggle-car',protect,toggleCarAvailability);
adminRouter.post('/delete-car',protect,deleteCar);

adminRouter.get('/dashboard',protect,getDashboardData);
adminRouter.post('/update-image',protect,upload.single("image"),updateUserImage);
export default adminRouter;