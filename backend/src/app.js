import express from 'express';
import userRoutes from './routes/user.routes.js';
import contentRoutes from './routes/content.routes.js';
import cookieParser from 'cookie-parser';

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use('/user', userRoutes);
app.use('/content', contentRoutes);





export default app;