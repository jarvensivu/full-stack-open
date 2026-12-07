import express from 'express';
import cors from 'cors';
import diagnoseRouter from './routes/diagnoses.ts';
import patientRouter from './routes/patients.ts';
import pingRouter from './routes/ping.ts';

const app = express();

const allowedOrigins = ['http://localhost:3000', 'http://localhost:5173'];

const options: cors.CorsOptions = {
  origin: allowedOrigins
};

app.use(cors(options));

app.use(express.json());

const PORT = 3001;

app.use("/api/diagnoses", diagnoseRouter);
app.use("/api/patients", patientRouter);
app.use("/api/ping", pingRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
