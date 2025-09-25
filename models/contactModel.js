import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
    },
    phone: {
        type: String,
        required: [true, "전화번호를 꼭 입력해야합니다."],
    },
}, {timestamps: true});

export default mongoose.model("Contact", contactSchema);