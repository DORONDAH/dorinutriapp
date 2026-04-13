import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { pino } from 'pino';
import * as authHandler from './handlers/authHandler';
import * as searchHandler from './handlers/searchHandler';
import * as historyHandler from './handlers/historyHandler';

const logger = pino({
  transport: {
    target: 'pino-pretty',
  },
});

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Auth Routes
app.post('/api/auth/register', authHandler.handleRegister);
app.post('/api/auth/login', authHandler.handleLogin);

// Search Routes
app.get('/api/search', searchHandler.handleSearch);
app.get('/api/search/barcode/:code', searchHandler.handleBarcode);

// History Routes
app.get('/api/history', historyHandler.handleHistory);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
