import api from "configs/axios";

export const getTermSessions = async ({ queryKey }) => {
    const { term_id, ...filters } = queryKey[1];
    const queryString = new URLSearchParams(filters);
    return await api.get(`/terms-sessions/${term_id}/?${queryString}`);
}

export const editTermSession = async ({ id, data }) =>  await api.put(`/terms-sessions/${id}`, data);

export const createTermSession = async ({ data, urlParam }) => await api.post(`/terms-sessions/${urlParam}`, data);

export const deleteTermSession = async id => {
    const data = { "is_deleted": true };
    return await api.patch(`/terms-sessions/${id}/soft-delete`, data);
};
