import { Schema, model } from "mongoose";
const userSchema = new Schema({
    firstName: {
        type: String,
        required: true,
        minLength: [2, 'min name length is 2 char while you have entre {VALUE} '],
        maxLength: 20,
        validate: {
            validator: function (value) {
                if (value === 'admin') {
                    return false;
                }
                return true;
            },
            message: props => `${props.value} is not a valid name`
        },
    },
    middleName: {
        type: String,
        required: true,
        minLength: [2, 'min name length is 2 char while you have entre {VALUE} '],
        maxLength: 20,
    },
    lastName: {
        type: String,
        required: true,
        minLength: [2, 'min name length is 2 char while you have entre {VALUE} '],
        maxLength: 20,
    },
    email: {
        type: String,
        unique: true
        
    },
    gender: {
        type: String,
        // enum: ['male', 'female'],
        enum: { values: ['male', 'female'], message: "only male or female has excepted" },
        default: 'male'
    },
    salary: {
        type: Number,
        min: 1000,
        max:15000
    },
    password: String
}, {
    // collection: "Eman_Users"
    //strict: false
    // autoIndex:false
    // validateBeforeSave:false
    // capped: {
    //     size: 1024,
    //     max:3
    // }
    //versionKey: false,
   // optimisticConcurrency: true,
    id: true,
    toJSON: { virtuals: true },
    toObject:{virtuals:true}
    
});

userSchema.virtual("fullName").set(function (value) {
    console.log({ value });
    const { firstName, middleName, lastName } = value.split(" ") || [];
    this.set({ firstName, middleName, lastName });
});

userSchema.virtual("fullName").get(function () {
    return `${this.firstName} ${this.middleName} ${this.lastName}`;
});
const UserModel = model("User", userSchema);

export default UserModel;
UserModel.syncIndexes();



