import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import { Loans } from './models/Loans';
import { loanApplicationController } from './controllers/loan-applicationController';
import { loansController } from './controllers/loansController';

const app = express();
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/defibridge', { useNewUrlParser: true, useUnifiedTopology: true });

// Define API endpoints
app.get('/api/loans', loansController.getLoans);
app.post('/api/loan-application', loanApplicationController.createLoanApplication);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server started on port ${port}`));