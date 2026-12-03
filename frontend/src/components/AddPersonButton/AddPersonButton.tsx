'use client';

import { Plus } from 'lucide-react';
import { Button } from 'src/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from 'src/components/ui/tooltip';

interface AddPersonButtonProps {
    onClick: () => void;
    disabled?: boolean;
}

export default function AddPersonButton({ onClick, disabled = false }: AddPersonButtonProps) {
    return (
        <Tooltip>
            <TooltipTrigger render={
                <Button
                    type="button"
                    onClick={onClick}
                    disabled={disabled}
                    aria-label={disabled ? 'Chỉ admin hoặc editor mới có thể thêm người' : 'Thêm thông tin người mới'}
                    variant="ghost"
                    size="icon-lg"
                    className="shrink-0 cursor-pointer rounded-lg text-primary hover:bg-primary/10"
                >
                    <Plus className="size-5" aria-hidden="true" />
                </Button>
            } />
            <TooltipContent side="bottom">
                {disabled ? 'Chỉ admin hoặc editor mới có thể thêm người' : 'Thêm thông tin người mới'}
            </TooltipContent>
        </Tooltip>
    );
}
