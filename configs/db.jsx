import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

const sql = neon("postgresql://AI-Course-Generator_owner:q0KoWZT2UCSh@ep-fancy-night-a5dyndcy.us-east-2.aws.neon.tech/AI-Course-Generator?sslmode=require");
export const db = drizzle({ client: sql });


