import serverless from 'serverless-http';
import { createApiApp } from '../../serverApp';

const app = createApiApp();

export const handler = serverless(app);
