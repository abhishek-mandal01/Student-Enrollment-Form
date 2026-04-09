# Student Enrollment Form

## Description

The Student Enrollment Form is a web-based application built using **HTML5**, **Bootstrap 3**, **jQuery**, and the **JsonPowerDB (JPDB) API**.

The form stores data in the `STUDENT-TABLE` relation within the `SCHOOL-DB` database. Each student record is uniquely identified by their **Roll Number**, which serves as the primary key. When a roll number is entered, the system automatically checks if the student already exists in the database and provides appropriate options to either save a new record or update an existing one.

---

## Screenshot

![Student Enrollment Form](resources/image.png)

---

## Benefits of using JsonPowerDB

1. **NoSQL Database**: JsonPowerDB is a lightweight, schema-less database. This means we can easily modify the data structure as requirements change.

2. **REST API Support**: JPDB provides a simple REST API that can be accessed directly from the browser using JavaScript, eliminating the need for a separate backend server. This reduces deployment costs.

3. **Real-time Data Management**: The database operations are performed in real-time, allowing instant feedback to users.

4. **Easy Integration with Frontend**: With the `jpdb-commons.js` library, integrating JPDB operations into a frontend application is straightforward. Helper functions like `createPUTRequest()`, `createGET_BY_KEYRequest()`, and `createUPDATERecordRequest()` simplify database interactions.

5. **Token-based Security**: All database operations are authenticated using a connection token, ensuring that only authorized applications can access the data.

6. **Minimal Learning Curve**: JPDB uses JSON format for data. This makes it easy to work with and understand the data structure.

---

## Release History

### Version 1.0 - Initial Release
**Date**: April 9, 2026

**Features**:
- Student enrollment form with six input fields
- Roll Number as primary key
- Save new student records
- Update existing student records
- Form validation for all fields
- Reset functionality
- Integration with JsonPowerDB API
- Responsive Bootstrap-based UI

**GitHub Release**: [v1.0](https://github.com/yourprofile/student-enrollment-form/releases/tag/v1.0)

**Files**:
- `forms.html` - Main form interface
- `forms.js` - Business logic and JPDB integration
- `README.md` - Project documentation

---

## Sources

1. **JsonPowerDB Official Documentation**: [https://www.jsonpowerdb.com/](https://www.jsonpowerdb.com/)
2. **Bootstrap 3 Documentation**: [https://getbootstrap.com/docs/3.4/](https://getbootstrap.com/docs/3.4/)
3. **jQuery Documentation**: [https://jquery.com/](https://jquery.com/)
4. **MDN Web Docs - HTML Forms**: [https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form)
5. **REST API Best Practices**: [https://restfulapi.net/](https://restfulapi.net/)

---

## Technical Details

- **Framework**: Bootstrap 3.4.1
- **Library**: jQuery 3.5.1
- **Backend**: JsonPowerDB API
- **Database**: SCHOOL-DB (STUDENT-TABLE relation)
- **Authentication**: Token-based (connection token required)
- **Data Storage**: LocalStorage (for temporary record number storage)

## System Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Active internet connection (to connect to JsonPowerDB API)
- JavaScript enabled in browser

### Contact & Support

For issues, suggestions, or improvements, please reach out at 18mandalabhishek@gmail.com

---

**Last Updated**: April 9, 2026
