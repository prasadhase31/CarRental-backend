import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import connectDB from './configs/db.js';
import userRouter from './routes/userRoutes.js';
import adminRouter from './routes/adminRoutes.js';
import bookingRouter from './routes/bookingRoutes.js';
import paymentRouter from "./routes/paymentRoutes.js";
import driverRouter from "./routes/driverRoutes.js";


const app = express();

await connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('Server is running'));
console.log("Router attached");
app.use('/api/user', userRouter);
app.use('/api/admin', adminRouter);
app.use('/api/bookings', bookingRouter);
app.use("/api/payment", paymentRouter);
app.use("/api/driver", driverRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));

