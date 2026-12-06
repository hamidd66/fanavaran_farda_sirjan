import api from "configs/axios";

export const getCurrentUser = async () => await api.get("/user/me");

export const loginNationalCodePassword = async data => await api.post("/user/login/national-code-password", data);

export const registerStudent = async data => await api.post("/user/register/student", data);

export const getPublicTeachers = async () => await api.get("/user/public?roles=teacher");

export const logoutCurrent = async () => await api.post("/user/logout-current");

export const getUserById = async ({ queryKey }) => await api.get(`/user/${queryKey[1]}`);

export const getStudents = async ({ queryKey }) => {
    const queryString = new URLSearchParams(queryKey[1]);
    return await api.get(`/user/?roles=student&${queryString}`)
};

export const getTeachers = async ({ queryKey }) => {
    const queryString = new URLSearchParams(queryKey[1]);
    return await api.get(`/user/?roles=teacher&${queryString}`)
};

export const getAdmins = async ({ queryKey }) => {
    const queryString = new URLSearchParams(queryKey[1]);
    return await api.get(`/user/?roles=admin&${queryString}`)
};

export const createStudent = async data => await api.post('/user/admin/register/student', data);

export const createTeacher = async formData => {
    const data = JSON.parse(formData.get("data"));
    data.role_name = 'teacher';
    formData.set("data", JSON.stringify(data));

    return await api.post('/user/admin/register/staff', formData)
};

export const createAdmin = async formData => {
    const data = JSON.parse(formData.get("data"));
    data.role_name = 'admin';
    formData.set("data", JSON.stringify(data));

    return await api.post('/user/admin/register/staff', formData)
};

export const deleteUser = async id => {
    const data = { "is_deleted": true };
    return await api.patch(`/user/${id}/delete`, data);
};

export const editUser = async ({ id, data }) => await api.put(`/user/${id}`, data);
