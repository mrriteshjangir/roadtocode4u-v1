const mongoose = require('mongoose');
const Schema = mongoose.Schema;

let Student = new Schema({

    first_name: {
        type: 'string'
      },
      last_name: {
        type: 'string'
      },
      mobile: {
        type: 'string'
      },
      email: {
        type: 'string'
      },
      dob: {
        type: 'string'
      },
      institution: {
        type: 'string'
      },
      password: {
        type: 'string'
      },
      courses: {
        type: 'array',
        items: {
            type: 'objectId'
        }
      }
});

module.exports = mongoose.model('Student', Student);