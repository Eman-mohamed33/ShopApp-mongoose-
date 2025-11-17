import mongoose from "mongoose";
import UserModel from "../../models/User.model.js";
export const signup = async (req, res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const user = new UserModel(req.body);
        
        await user.save({ validateBeforeSave: false });
        // const user2 = await UserModel.findOne({ _id: user._id });
        
        // user.name = "Eman";
        // await user.save();
        // console.log({ user, user2 });
        // await user2.save();
        //ordered: true

        // const user = await UserModel.create(req.body.users, { validateBeforeSave: true, ordered: true, session });
        // const user = await UserModel.insertMany(req.body.users, {
        //     ordered:false,
        //     throwOnValidationError: false,
        //     // session,
        //     lean: false,
        //     rawResult:true
        // })
        await session.commitTransaction();
        res.status(201).json({ message: "Done", user });

    } catch (error) {
        await session.abortTransaction();
        await session.endSession();
        res.status(500).json({ message: "Server Error", error, info: error.message, stack: error.stack });
    }
}
