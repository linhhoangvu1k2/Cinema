const Contact = require('../models/contact.model.js');

// Tạo và lưu một liên hệ mới
exports.createContact = (req, res) => {
    // Validate request
    if (!req.body) {
        res.status(400).send({
            message: 'Content can not be empty!'
        });
        return;
    }

    // Tạo đối tượng Contact
    const contact = {
        name: req.body.name,
        phone: req.body.phone,
        address: req.body.address,
        email: req.body.email,
        message: req.body.message
    };

    // Lưu vào cơ sở dữ liệu
    Contact.create(contact, (err, data) => {
        if (err) {
            res.status(500).send({
                message: err.message || 'Some error occurred while creating the Contact.'
            });
        } else {
            res.send({ message: 'Contact was created successfully!', data });
        }
    });
};