import api from "configs/axios";

export const getCourseCategory = async ({ queryKey }) => {
    const queryString = new URLSearchParams(queryKey[1]);
    return await api.get(`/course-categories/?${queryString}`);
}

export const editCourseCategory = async ({ id, data }) => await api.put(`/course-categories/${id}`, data);

export const createCourseCategory = async data => await api.post("/course-categories", data);

export const deleteCourseCategory = async id => {
    const data = { "is_deleted": true };
    return await api.patch(`/course-categories/${id}/delete`, data);
};
