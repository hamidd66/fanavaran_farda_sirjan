export const getValue = (obj, path) => {
    return path?.split('.').reduce((value, part) => value?.[part], obj);
};
