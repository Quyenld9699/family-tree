'use client';

import React, { useEffect, useRef, useState } from 'react';
import { DateValue, formatDateDdMmYyyy, parseDdMmYyyy } from 'src/utils/dateUtils';
import { Input } from 'src/components/ui/input';

interface DateInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> {
    value?: DateValue;
    onChange: (value: string) => void;
}

export default function DateInput({ value, onChange, placeholder = 'dd/mm/yyyy', ...props }: DateInputProps) {
    const formattedValue = formatDateDdMmYyyy(value);
    const [draft, setDraft] = useState(formattedValue);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setDraft(formattedValue);
        inputRef.current?.setCustomValidity('');
    }, [formattedValue]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const nextValue = event.target.value;
        const parsed = parseDdMmYyyy(nextValue);
        setDraft(nextValue);
        event.currentTarget.setCustomValidity(parsed === null ? 'Nhập ngày hợp lệ theo dạng dd/mm/yyyy.' : '');

        if (parsed !== null) onChange(parsed);
    };

    return (
        <Input
            {...props}
            ref={inputRef}
            type="text"
            autoComplete="off"
            maxLength={10}
            pattern="[0-9]{2}/[0-9]{2}/[0-9]{4}"
            placeholder={placeholder}
            value={draft}
            onChange={handleChange}
        />
    );
}
