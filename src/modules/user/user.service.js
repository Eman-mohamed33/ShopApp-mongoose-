import UserModel from "../../models/User.model.js"

export const profile = async (req, res, next) => {
    try {
        const { userId } = req.params
        const user = await UserModel.findById(userId, {
            salary: 0,
            gender: 0
        }).lean();
        // console.log(typeof user);
        // console.log(typeof user._id);
       // console.log("68714b1fa3c0edcffc78986d"===user._id.toString());
        console.log(user);
        

        
        
        res.status(201).json({ message: "Done", user });

    } catch (error) {
        res.status(500).json({ message: "Server Error", error, info: error.message, stack: error.stack });
    }
}