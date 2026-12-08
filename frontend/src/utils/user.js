export const getDefaultPanel = user => {
    if (!user) return;

    const firstRole = user.roles?.findLast(
        role => role.is_access && role.is_active
    );

    return firstRole?.name;
};

export const getActiveRole = (user, role) => {
    if (!user || !role) return;

    const userRole = user.roles?.find(
        userRole => userRole.name === role
    );

    return {
        roleTitle: userRole?.title,
        isExist: !!userRole,
        isPossibility: !!(userRole?.is_access && userRole?.is_active),
        isAccess: !!userRole?.is_access,
        isActive: !!userRole?.is_active,
    };
}