'use client';

import { Plus } from 'lucide-react';
import { Button } from 'src/components/ui/button';

interface AddPersonButtonProps {
    onClick: () => void;
    disabled?: boolean;
}

export default function AddPersonButton({ onClick, disabled = false }: AddPersonButtonProps) {
    return (
        <Button
            type="button"
            onClick={onClick}
            disabled={disabled}
            aria-label={disabled ? 'Chỉ admin hoặc editor mới có thể thêm người' : 'Thêm thông tin người mới'}
            title={disabled ? 'Chỉ admin hoặc editor mới có thể thêm người' : 'Thêm thông tin người mới'}
            variant="outline"
            size="icon-lg"
            className="shrink-0 text-primary"
        >
            <Plus className="size-5" aria-hidden="true" />
        </Button>
    );
}
