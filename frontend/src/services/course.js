import api from "configs/axios";

export const getCourses = async ({ queryKey }) => {
    const queryString = new URLSearchParams(queryKey[1]);
    return await api.get(`/courses/?${queryString}`);
}

export const editCourse = async ({ id, data }) => await api.put(`/courses/${id}`, data);

export const createCourse = async data => await api.post("/courses", data);

export const deleteCourse = async id => {
    const data = { "is_deleted": true };
    return await api.patch(`/courses/${id}/soft-delete`, data);
};
