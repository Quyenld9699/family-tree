interface DeceasedHaloProps {
    size?: 'node' | 'avatar';
}

/** Decorative halo shown on deceased family members. */
export default function DeceasedHalo({ size = 'node' }: DeceasedHaloProps) {
    const dimensions = size === 'avatar' ? { width: 60, height: 30 } : { width: 40, height: 20 };

    return (
        <svg {...dimensions} viewBox="0 0 40 20" fill="none" aria-hidden="true" focusable="false">
            <ellipse cx="20" cy="10" rx="18" ry="6" stroke="#e8b94a" strokeWidth="2" />
        </svg>
    );
}
