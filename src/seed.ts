
import mysql from 'mysql2/promise';

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '2004Mila@',
    database: 'errorexplore',
    port: 3306
};

async function seed() {
    console.log('🌱 Starting seed...');
    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);

        // Ensure table exists
        await connection.query(`
            CREATE TABLE IF NOT EXISTS incidents (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description TEXT,
                severity VARCHAR(50),
                status VARCHAR(50),
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        const dummyIncidents = [
            {
                title: "API Connection Timeout",
                description: "The main API gateway is timing out after 30s latency spikes.",
                severity: "High",
                status: "Open"
            },
            {
                title: "Database Deadlock",
                description: "Deadlock detected in transaction logs during batch processing.",
                severity: "Critical",
                status: "In Progress"
            },
            {
                title: "UI Rendering Lag",
                description: "Dashboard lists are sluggish when loading >100 items.",
                severity: "Low",
                status: "Resolved"
            },
            {
                title: "Auth Token Expiry",
                description: "Users are being logged out prematurely.",
                severity: "High",
                status: "Resolved"
            },
            {
                title: "Image Upload Failure",
                description: "S3 bucket permissions denying write access for new uploads.",
                severity: "High",
                status: "Open"
            },
            {
                title: "CSS Grid Misalignment",
                description: "Footer overlap on mobile devices.",
                severity: "Low",
                status: "Open"
            },
            {
                title: "Payment Gateway Error",
                description: "Stripe webhook returning 400 Bad Request.",
                severity: "Critical",
                status: "In Progress"
            }
        ];

        for (const incident of dummyIncidents) {
            await connection.execute(
                'INSERT INTO incidents (title, description, severity, status) VALUES (?, ?, ?, ?)',
                [incident.title, incident.description, incident.severity, incident.status]
            );
        }

        console.log(`✅ Successfully added ${dummyIncidents.length} dummy incidents.`);

    } catch (error) {
        console.error('❌ Seed failed:', error);
    } finally {
        if (connection) await connection.end();
    }
}

seed();
