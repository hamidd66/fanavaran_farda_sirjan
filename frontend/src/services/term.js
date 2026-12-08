import api from "configs/axios";

export const getTerms = async ({ queryKey }) => {
    const { course_id, ...filters } = queryKey[1];
    const queryString = new URLSearchParams(filters);
    return await api.get(`/terms/${course_id}/?${queryString}`);
}

export const editTerm = async ({ id, data }) => await api.put(`/terms/${id}`, data);

export const createTerm = async ({ data, urlParam }) => await api.post(`/terms/${urlParam}`, data);

export const deleteTerm = async id => {
    const data = { "is_deleted": true };
    return await api.patch(`/terms/${id}/soft-delete`, data);
};
