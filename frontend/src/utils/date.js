export const formatGregorianToJalaliDate = (input, type = 'datetime') => {
    if (input === null || input === undefined || input === '') {
        return '—';
    }

    let date;

    // پشتیبانی از timestamp بر حسب ثانیه و میلی‌ثانیه
    if (typeof input === 'number') {
        date = new Date(input < 1e12 ? input * 1000 : input);
    } else if (input instanceof Date) {
        date = input;
    } else {
        let value = String(input).trim();

        // تبدیل تاریخ SQL به فرمت قابل پردازش
        value = value.replace(' ', 'T');

        // اگر timezone مشخص نشده باشد، UTC در نظر گرفته می‌شود
        if (/^\d{4}-\d{2}-\d{2}/.test(value) && !/(Z|[+-]\d{2}:?\d{2})$/i.test(value)) 
            value += 'Z';

        date = new Date(value);
    }

    if (Number.isNaN(date.getTime())) {
        return '—';
    }

    const dateFormatter = new Intl.DateTimeFormat(
        'fa-IR-u-ca-persian',
        {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            timeZone: 'UTC',
        }
    );

    const timeFormatter = new Intl.DateTimeFormat(
        'fa-IR',
        {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hourCycle: 'h23',
            timeZone: 'UTC',
        }
    );

    const datePart = dateFormatter.format(date);
    const timePart = timeFormatter.format(date);

    switch (type) {
        case 'date':
            return datePart;

        case 'time':
            return timePart;

        case 'datetime':
            return `${timePart} - ${datePart}`;

        default:
            return datePart;
    }
};
