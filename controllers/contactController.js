import asyncHandler from "express-async-handler";
import Contact from "../models/contactModel.js";

// @desc Get all contacts
// @route GET "/contacts"
const getAllContacts = asyncHandler(async (req, res) => {
    const contacts = await Contact.find();
    //res.sendFile("getAll.html", { root: "assets"});
    res.render("getAll.ejs");
});

// @desc Create a contact
// @route POST "/contacts"
const createContact = asyncHandler((req, res) => {
    console.log(req.body);
    const {name, email, phone} = req.body;
    if(!name || !phone) res.status(400).send("필수값이 입력되지 않았습니다.");
    const contact = Contact.create({
        name, email, phone,
    });
    res.status(200).send("Create Contacts");
});

// @desc View contact for ID
// @route GET "/contacts/:id"
const viewContact_id = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    // const name = req.params.id;
    // contst contact = await Contact.findOne({ name: name});
    res.status(200).send(contact); 
});

// @desc Update contact for ID
// @route PUT "/contacts/:id"
const updateContact_id = asyncHandler(async (req, res) => {
    const { name, email, phone } = req.body;
    /* const contact = await Contact.findById(req.params.id);
    if(!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }

    contact.name = name;
    contact.email = email;
    contact.phone = phone;

    contact.save(); */
    const updatedContact = await Contact.findByIdAndUpdate( req.params.id, 
        { name, email, phone },
        { new: true}
    );
    if(!updatedContact) {
        res.status(404);
        throw new Error("Contact not found");
    }

    res.status(200).json(updatedContact);
    
});

// @desc Delete contact for ID
// @route DELETE "/contacts/:id"
const deleteContact_id = asyncHandler(async (req, res) => {
    //const deleteContact = await Contact.findByIdAndDelete(req.params.id);
    //find -> delete
    const contact = await Contact.deleteOne({ _id: req.params.id});
    if(contact.deletedCount === 0) {
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(200).send("Delete Contacts for ID: " + req.params.id); 
}); //여기부분 수정 -> findByIDAndDelete 사용해보기(예제는 findById 랑 deleteOne 으로 함)

export default {
    getAllContacts, createContact, viewContact_id, updateContact_id, deleteContact_id
};