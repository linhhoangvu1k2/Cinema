const db = require('../config/db');

const Contact = {};

// Tạo một liên hệ mới
Contact.create = (newContact, result) => {
    db.query('INSERT INTO Contacts SET ?', newContact, (err, res) => {
        if (err) {
            console.log('error: ', err);
            result(err, null);
            return;
        }
        result(null, { id: res.insertId, ...newContact });
    });
};

module.exports = Contact;