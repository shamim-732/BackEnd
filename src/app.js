import express from 'express';
import userRoute from './routes/userRoutes.js';

const app = express();

// Middleware
// app.use(express.json());

app.use('/test', userRoute);

// Start server
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
