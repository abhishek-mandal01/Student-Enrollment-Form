const jpdbBaseURL = "http://api.login2explore.com:5577";
const jpdbIRL = "/api/irl";
const jpdbIML = "/api/iml";
const stdDBName = "SCHOOL-DB";
const stdRelationName = "STUDENT-TABLE";
const connToken = "90934787|-31949238542249463|90958152";

function resetForm() {
    $("#rollno").val("");
    $("#fullname").val("");
    $("#class").val("");
    $("#birthdate").val("");
    $("#address").val("");
    $("#enrollmentdate").val("");
    $("#rollno").prop("disabled", false);
    $("#save").prop("disabled", true);
    $("#update").prop("disabled", true);
    $("#reset").prop("disabled", true);
    $("#rollno").focus();
}

function validateData() {
    var rollno = $("#rollno").val();
    var fullname = $("#fullname").val();
    var stdclass = $("#class").val();
    var birthdate = $("#birthdate").val();
    var address = $("#address").val();
    var enrollmentdate = $("#enrollmentdate").val();
    if (rollno === "") {
        alert("Roll No missing");
        $("#rollno").focus();
        return "";
    }
    if (fullname === "") {
        alert("Full Name missing");
        $("#fullname").focus();
        return "";
    }
    if (stdclass === "") {
        alert("Class missing");
        $("#class").focus();
        return "";
    }
    if (birthdate === "") {
        alert("Birth Date missing");
        $("#birthdate").focus();
        return "";
    }
    if (address === "") {
        alert("Address missing");
        $("#address").focus();
        return "";
    }
    if (enrollmentdate === "") {
        alert("Enrollment Date missing");
        $("#enrollmentdate").focus();
        return "";
    }
    var jsonStrObj = {
        "Roll-No": rollno,
        "Full-Name": fullname,
        "Class": stdclass,
        "Birth-Date": birthdate,
        "Address": address,
        "Enrollment-Date": enrollmentdate
    };
    return JSON.stringify(jsonStrObj);
}


function saveData() {
    var jsonStrObj = validateData();
    if (jsonStrObj === "") return;
    var putRequest = createPUTRequest(connToken, jsonStrObj, stdDBName, stdRelationName);
    jQuery.ajaxSetup({ async: false });
    var resJsonObj = executeCommandAtGivenBaseUrl(putRequest, jpdbBaseURL, jpdbIML);
    jQuery.ajaxSetup({ async: true });
    resetForm();
    $("#rollno").focus();
}

function getRollNoAsJsonObj() {
    var rollno = $("#rollno").val();
    var jsonStr = { "Roll-No": rollno };
    return JSON.stringify(jsonStr);
}

function getStudent() {
    var rollNoJsonObj = getRollNoAsJsonObj();
    var getRequest = createGET_BY_KEYRequest(connToken, stdDBName, stdRelationName, rollNoJsonObj);
    jQuery.ajaxSetup({ async: false });
    var resJsonObj = executeCommandAtGivenBaseUrl(getRequest, jpdbBaseURL, jpdbIRL);
    jQuery.ajaxSetup({ async: true });
    if (resJsonObj.status === 400) {
        $("#save").prop("disabled", false);
        $("#reset").prop("disabled", false);
        $("#fullname").focus();
    }
    else if (resJsonObj.status === 200) {
        $("#rollno").prop("disabled", true);
        fillData(resJsonObj);

        $("#update").prop("disabled", false);
        $("#reset").prop("disabled", false);
        $("#fullname").focus();
    }
}

function fillData(jsonObj) {
    saveRecNo2LS(jsonObj);
    var record = JSON.parse(jsonObj.data).record;
    $("#fullname").val(record["Full-Name"]);
    $("#class").val(record["Class"]);
    $("#birthdate").val(record["Birth-Date"]);
    $("#address").val(record["Address"]);
    $("#enrollmentdate").val(record["Enrollment-Date"]);
}

function saveRecNo2LS(jsonObj) {
    var lvData = JSON.parse(jsonObj.data);
    localStorage.setItem("recno", lvData.rec_no);
}

function updateData() {
    $("#update").prop("disabled", true);
    var jsonUpd = validateData();
    var updateRequest = createUPDATERecordRequest(connToken,jsonUpd,stdDBName,stdRelationName,localStorage.getItem("recno"));
    jQuery.ajaxSetup({ async: false });
    var resJsonObj = executeCommandAtGivenBaseUrl(updateRequest, jpdbBaseURL, jpdbIML);
    jQuery.ajaxSetup({ async: true });
    console.log(resJsonObj);
    resetForm();
    $("#rollno").focus();
}
$(document).ready(function () {
    $("#rollno").focus();
});
