// locale               	    fa-IR               	زبان و نوع ارقام
// useGrouping                  false               	گروه‌بندی سه‌رقمی
// preserveLeadingZeros    	    true                	حفظ صفرهای ابتدایی
// minimumFractionDigits        (تنظیم خودکار)         (حداقل اعشار)
// maximumFractionDigits        (تنظیم خودکار)         (حداکثر اعشار)
// style                	    decimal             	نوع نمایش
// currency             	    —                   	نوع واحد پول
// signDisplay     	            auto                	نحوه نمایش علامت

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

    const leadingZeros = preserveLeadingZeros ? rawValue.match(/^0+(?=\d)/)?.[0] || '' : '';

    const normalizedValue = rawValue.replace(/^0+(?=\d)/, '');

    const isInteger = /^\d+$/.test(normalizedValue);

    const isBigNumber = isInteger && BigInt(normalizedValue) > BigInt(Number.MAX_SAFE_INTEGER);

    if (isBigNumber) {
        const formattedValue = new Intl.NumberFormat(locale, {
            useGrouping,
            maximumFractionDigits: 0,
            ...formatOptions,
        }).format(BigInt(normalizedValue));

        return leadingZeros + formattedValue;
    }

    const numericValue = Number(normalizedValue);

    if (!Number.isFinite(numericValue)) return value;

    const formatter = new Intl.NumberFormat(locale, {
        useGrouping,
        ...formatOptions,
    });

    let formattedValue = formatter.format(numericValue);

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

export const formatDuration = minutes => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${hours.toLocaleString('fa-IR')}:${String(remainingMinutes).padStart(2, '0').replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d])}`;
}
