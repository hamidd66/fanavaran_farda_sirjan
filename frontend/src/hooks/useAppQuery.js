import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import useDebounce from './useDebounce';


export function useTableMutation(mutationFn, queryKeyName) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn,
        onSuccess: () => queryClient.refetchQueries({ queryKey: [queryKeyName] }),
    });
};

export function useTableQuery(queryFn, queryKeyName, filterForm, params = {}, options = {}) {
    const debouncedSearch = useDebounce(filterForm.search, 400);
    return useQuery({
        queryKey: [queryKeyName, {
            ...filterForm,
            search: debouncedSearch,
            ...params,
        }],
        queryFn,
        placeholderData: previousData => previousData,
        ...options,
    });
};

export function useLookupListQuery(queryFn, queryKeyName, dataKey, labelName, params = {}, options = {}) {
    return useQuery({
        queryKey: [queryKeyName, {
            ...params,
        }],
        queryFn,
        select: data => data.data[dataKey].map(item => ({
            value: item.id,
            label: item[labelName],
        })),
        ...options,
    });
}