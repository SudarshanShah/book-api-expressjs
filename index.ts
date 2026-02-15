import app from "./src/app.js";
import { pool } from "./src/db/db.js";

const PORT = 8000;

(async () => {
    try {
        await pool.query("select 1");
        console.log("✅ Database connected");

        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });
    } catch (err) {
        console.error("❌ Failed to start server", err);
        process.exit(1);
    }
})();
