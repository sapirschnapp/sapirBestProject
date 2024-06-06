import * as express from "express";
import * as bodyParser from "body-parser";
import { AppDataSource } from "./data-source";
import * as cors from 'cors';
import * as morgan from 'morgan';
import * as errorHandler from 'errorhandler';
import UserRoutes from './routes/UserRoutes';
import logger from './middleware/logger';

AppDataSource.initialize().then(async () => {
    const app = express();
    app.use(cors());
    app.use(morgan('dev'));
    app.use(express.json());
    app.use(errorHandler());
    app.use(bodyParser.json());

    // Use routes
    app.use('/users', UserRoutes);

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log("Open http://localhost:3000/users to see results");
    });
    
}).catch(error => logger.error(error));
