import * as express from "express";
import * as bodyParser from "body-parser";
import { AppDataSource } from "./data-source";
import * as cors from 'cors';
import * as morgan from 'morgan';
import UserRouter from './routes/UserRouter';
import OrderRouter from './routes/OrderRouter'; 
import ProductRouter from './routes/ProductRouter'; 
import logger from './middleware/logger';
import setupSwagger from './swagger';

AppDataSource.initialize().then(async () => {
    const app = express();
    app.use(cors());
    app.use(morgan('dev'));
    app.use(express.json());
    app.use(bodyParser.json());

    setupSwagger(app);

    app.use('/users', UserRouter);
    app.use('/orders', OrderRouter); 
    app.use('/products', ProductRouter); 

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
        console.log(`Open http://localhost:${PORT}/users to see results`);
        console.log(`Open http://localhost:${PORT}/orders to see results`);
        console.log(`Open http://localhost:${PORT}/products to see results`);
        console.log("Open http://localhost:3000/api-docs to see Swagger documentation");
    });
    
}).catch(error => logger.error(error));
