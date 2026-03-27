const asyncHandler = require("express-async-handler");
const { getAllStudents, addNewStudent, getStudentDetail, setStudentStatus, updateStudent } = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
    console.log("get all");
    const { userId, roleId, name } = req.query;
    const students = await getAllStudents({ userId, roleId, name });
    res.json({ students });
});

const handleAddStudent = asyncHandler(async (req, res) => {
    const payload = req.body;
    const { id: userId } = req.params;
    const { id: reviewerId } = req.user;
    const message = await addNewStudent({ ...payload, userId, reviewerId });
    res.json(message);

});

const handleUpdateStudent = asyncHandler(async (req, res) => {
    const { id: userId } = req.params;
    const payload = req.body;
    const message = await updateStudent({ ...payload, userId });
    res.json(message);
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
    const payload = req.params;
    const studentDetail = await getStudentDetail(payload.id);
    res.json(studentDetail);
});

const handleStudentStatus = asyncHandler(async (req, res) => {
    const payload = req.params;
    const status = req.body.status;
    const { id: reviewerId } = req.user;
    const accountDetail = await setStudentStatus({userId: payload.id, reviewerId, status});
    res.json(accountDetail);
});

module.exports = {
    handleGetAllStudents,
    handleGetStudentDetail,
    handleAddStudent,
    handleStudentStatus,
    handleUpdateStudent,
};
