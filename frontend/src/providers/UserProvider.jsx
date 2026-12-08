import { useQuery } from '@tanstack/react-query';

import { UserContext } from 'contexts/UserContext';
import { getCurrentUser } from 'services/user';

function UserProvider({ children }) {

    const { data: user, isPending, isSuccess, isError, error, refetch } = useQuery({
        queryKey: ["currentUser"],
        queryFn: getCurrentUser,
    });

    console.log(user);

    const value = { user, isPending, isSuccess, isError, error, refetch };
    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    )
}

export default UserProvider