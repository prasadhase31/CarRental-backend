import User from "../models/user.js";
import imagekit from "../configs/imageKit.js"; 
import Booking from "../models/Booking.js";
import Car from "../models/car.js";
import fs from "fs";

//Api to change role to admin
export const changeRoleToAdmin=async(req,res)=>{
    try {
        const {_id}=req.user;
        await User.findByIdAndUpdate(_id,{role:"admin"});
        res.json({success:true,message:"Now you can list cars"});
    }catch (error) {
        console.log( error.message);
        res.json({ success: false, message: error.message });
    }
}
//Api to list a car
export const addCar=async(req,res)=>{
    try{
   const{_id}=req.user;
   let car=JSON.parse(req.body.carData);
   const imageFile=req.file;

//upload to imagekit
   const fileBuffer=fs.readFileSync(imageFile.path);
   const response = await imagekit.upload({
    file:fileBuffer,
    fileName:imageFile.originalname,
    folder:'/cars'
   })

   var optimizedImageUrl=imagekit.url({
    path:response.filePath,
    transformation:[
       { width:"1280"},
       {quality:"auto"},//auto compression
       {format:"webp"}//covert to modern format
    ]
   });

   const image=optimizedImageUrl;
   await Car.create({...car,admin:_id,image});
   res.json({success:true,message:"Car added successfully"});
   
}catch(error){
        console.log( error.message);
        res.json({ success: 'false', message: error.message });
    }
}
//Api to list admin cars
export const getAdminCars=async(req,res)=>{
    try{
       const {_id}=req.user;
       const cars=await Car.find({admin:_id})
       res.json({success:true,cars});
    }catch(error){
        console.log( error.message);
        res.json({ success: 'false', message: error.message });
    }
}
//Api to toggle car availability
export const toggleCarAvailability=async(req,res)=>{
     try{
       const {_id}=req.user;
       const {carId}=req.body;
       const car=await Car.findById(carId);
    //checking is car belongs to user
       if(car.admin.toString()!==_id.toString()){
        return res.json({success:false,message:"You are not authorized to change availability of this car"});
       }

       car.isAvailable=!car.isAvailable;
       await car.save();
       res.json({success:true,message:"availability changed successfully"});
    }catch(error){
        console.log( error.message);
        res.json({ success: 'false', message: error.message });
    }
} 

//Api to delete a car
export const deleteCar=async(req,res)=>{
     try{
       const {_id}=req.user;
       const {carId}=req.body;
       const car=await Car.findById(carId);
    //checking is car belongs to user
       if(car.admin.toString()!==_id.toString()){
        return res.json({success:false,message:"You are not authorized to change availability of this car"});
       }

       car.admin=null;
       car.isAvailable=false;
       await car.save();
       res.json({success:true,message:"car removed successfully"});
    }catch(error){
        console.log( error.message);
        res.json({ success: 'false', message: error.message });
    }
} 

//Api to get dashboard data
 export const getDashboardData=async(req,res)=>{
    try{
        const{_id,role}=req.user;

        if(role!=="admin"){
            return res.json({success:false,message:"You are not authorized to view dashboard"});
        }
        const cars=await Car.find({admin:_id});
        const bookings=await Booking.find({admin:_id}).populate('car').sort({createdAt:-1});
        
        const pendingBookings=await Booking.find({admin:_id,status:"pending"});
        const completedBookings=await Booking.find({admin:_id,status:"confirmed"});


       const monthlyReveneu=bookings.slice().filter(booking=>booking.status==="confirmed").reduce((acc,booking)=>acc + booking.price,0);


       const dashboardData={
        totalCars:cars.length,
        totalBookings:bookings.length,
        pendingBookings:pendingBookings.length,
        completedBookings:completedBookings.length,
        recentBookings:bookings.slice(0,3),
        monthlyReveneu
       }
         res.json({success:true,dashboardData});

    }catch(error){
        console.log( error.message);
        res.json({ success: 'false', message: error.message });
    }
 }
//Api to update user image
export const updateUserImage=async(req,res)=>{
    try{
      const{_id}=req.user;
        const imageFile=req.file;

//upload to imagekit
   const fileBuffer=fs.readFileSync(imageFile.path);
   const response = await imagekit.upload({
    file:fileBuffer,
    fileName:imageFile.originalname,
    folder:'/users'
   })

 var optimizedImageUrl=imagekit.url({
    path:response.filePath,
    transformation:[
       { width:"400"},
       {quality:"auto"},//auto compression
       {format:"webp"}//covert to modern format
    ]
   });

   const image=optimizedImageUrl;
   await User.findByIdAndUpdate(_id,{image});
   res.json({success:true,message:"image update"});
   
    }catch(error){
        console.log( error.message);
        res.json({ success: 'false', message: error.message });
    }
}

    