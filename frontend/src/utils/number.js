// locale               	    fa-IR               	زبان و نوع ارقام
// useGrouping                  false               	گروه‌بندی سه‌رقمی
// preserveLeadingZeros    	    true                	حفظ صفرهای ابتدایی
// minimumFractionDigits        (تنظیم خودکار)         (حداقل اعشار)
// maximumFractionDigits        (تنظیم خودکار)         (حداکثر اعشار)
// style                	    decimal             	نوع نمایش
// currency             	    —                   	نوع واحد پول
// signDisplay     	            auto                	نحوه نمایش علامت

// export const formatNumber = (value, options = {}) => {
//     if (value == null || value === '') return value ?? '—';

//     const {
//         locale = 'fa-IR',
//         useGrouping = false,
//         preserveLeadingZeros = true,
//         ...formatOptions
//     } = options;

//     if (Object.keys(options).length === 0) return value;

//     const rawValue = String(value);

//     if (/^\d+$/.test(rawValue) && !formatOptions.style) {
//         console.log("||||| " + rawValue)
//         return new Intl.NumberFormat(locale, {
//             useGrouping,
//             maximumFractionDigits: 0,
//             ...formatOptions,
//         }).format(BigInt(rawValue));
//     }

//     console.log("===== " + rawValue)

//     const leadingZeros = preserveLeadingZeros ? rawValue.match(/^0+(?=\d)/)?.[0] || '' : '';

//     const numericValue = Number(rawValue);

//     if (!Number.isFinite(numericValue)) return value;

//     const formatter = new Intl.NumberFormat(locale, {
//         useGrouping,
//         ...formatOptions,
//     });

//     let formattedValue = formatter.format(numericValue);

//     if (leadingZeros) {
//         formattedValue = new Intl.NumberFormat(locale, {
//             useGrouping: false,
//         }).format(Number(leadingZeros)) + formattedValue;
//     }

//     return formattedValue;
// };


export const formatNumber = (value, options = {}) => {
    if (value == null || value === '') return value ?? '—';

    const {
        locale = 'fa-IR',
        useGrouping = false,
        preserveLeadingZeros = true,
        ...formatOptions
    } = options;

    if (Object.keys(options).length === 0) return value;

    const rawValue = String(value);

    // استخراج صفرهای ابتدایی
    const leadingZeros = preserveLeadingZeros ? rawValue.match(/^0+(?=\d)/)?.[0] || '' : '';

    // حذف صفرهای ابتدایی برای پردازش عدد
    const normalizedValue = rawValue.replace(/^0+(?=\d)/, '');

    // تشخیص عدد صحیح
    const isInteger = /^\d+$/.test(normalizedValue);

    // تشخیص اعداد بزرگ‌تر از محدوده امن Number
    const isBigNumber = isInteger && BigInt(normalizedValue) > BigInt(Number.MAX_SAFE_INTEGER);

    // فرمت اعداد بزرگ با BigInt
    if (isBigNumber) {
        const formattedValue = new Intl.NumberFormat(locale, {
            useGrouping,
            maximumFractionDigits: 0,
            ...formatOptions,
        }).format(BigInt(normalizedValue));

        return leadingZeros + formattedValue;
    }

    // پردازش اعداد معمولی
    const numericValue = Number(normalizedValue);

    if (!Number.isFinite(numericValue)) return value;

    const formatter = new Intl.NumberFormat(locale, {
        useGrouping,
        ...formatOptions,
    });

    let formattedValue = formatter.format(numericValue);

    // بازگرداندن صفرهای ابتدایی
    if (leadingZeros) {
        formattedValue =
            new Intl.NumberFormat(locale, {
                useGrouping: false,
            }).format(Number(leadingZeros)) + formattedValue;
    }

    return formattedValue;
};

export const convertDigits = (value, locale = "fa-IR") => {
    const digits = "۰۱۲۳۴۵۶۷۸۹";

    return String(value).replace(/[0-9۰-۹٠-٩]/g, (digit) => {
        let number;

        if (digit >= "۰" && digit <= "۹") {
            number = digit.charCodeAt(0) - 1776;
        } else if (digit >= "٠" && digit <= "٩") {
            number = digit.charCodeAt(0) - 1632;
        } else {
            number = Number(digit);
        }

        return locale === "fa-IR" ? digits[number] : String(number);
    });
};
