import * as express from "express";
import * as bodyParser from "body-parser";
import { AppDataSource } from "./data-source";
import * as cors from 'cors';
import * as morgan from 'morgan';
import UserRouter from './routes/UserRouter';
import AuthRouter from './routes/AuthRouter';
import logger from './middleware/logger';

AppDataSource.initialize().then(async () => {
    const app = express();
    app.use(cors());
    app.use(morgan('dev'));
    app.use(express.json());
    app.use(bodyParser.json());

    app.use('/users', UserRouter);
    app.use('/auth', AuthRouter);

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log("Open http://localhost:3000/users to see results");
    });
    
}).catch(error => logger.error(error));
