import app from "./app.js";
import { PORT } from "./config/env.js"
import connectDB from "./config/db.js"

await connectDB();

const startServer = () => {

    app.listen(PORT, () => {
        console.log(`Server is running at port ${PORT}`);
    })

}

startServer();