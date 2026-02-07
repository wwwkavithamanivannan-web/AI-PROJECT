import 'dotenv/config';
/** @type { import("drizzle-kit").Config } */
export default {
    schema: "./configs/Schema.jsx",
    dialect: 'postgresql',
    dbCredentials: {
        url: "postgresql://AI-Course-Generator_owner:q0KoWZT2UCSh@ep-fancy-night-a5dyndcy.us-east-2.aws.neon.tech/AI-Course-Generator?sslmode=require",
    },
};
