'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from 'src/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from 'src/components/ui/tooltip';

export default function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const isDark = resolvedTheme === 'dark';
    const label = isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối';

    return (
        <Tooltip>
            <TooltipTrigger
                render={
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={label}
                        onClick={() => setTheme(isDark ? 'light' : 'dark')}
                    >
                        {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
                    </Button>
                }
            />
            <TooltipContent side="bottom">{label}</TooltipContent>
        </Tooltip>
    );
}
