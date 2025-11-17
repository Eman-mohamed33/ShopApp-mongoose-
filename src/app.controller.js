import express from "express";
import ConnectDB from "./DB/connection.db.js";
import authController from "./modules/auth/auth.controller.js";
import userController from "./modules/user/user.controller.js";

async function bootstrap() {
    const app = express();
    const port = 3000;
    // DB
    await ConnectDB();
    // convert json buffer
    app.use(express.json());
    // Routing
    app.get("/", (req, res, next) => res.json({ message: "Welcome to shopApp" }));
    app.use("/auth", authController);
    app.use("/user", userController);

    app.use("{/*dummy}", (req, res, next) => res.json({ message: "In-valid routing page" }));
    app.listen(port, () => console.log(`Server is running on port ${port}`));
}
export default bootstrap;
