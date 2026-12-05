'use client';

import { Handle, Node, NodeProps, Position } from '@xyflow/react';
import Image from 'next/image';
import React, { memo } from 'react';
import { MALE_COLOR, PersonNodeHeight, PersonNodeWidth } from 'src/constants';
import { Avatar_Female, Avatar_Male } from 'src/constants/imagePaths';
import { PersonInfo } from 'src/schema/PersonInfo';
import { isMale } from 'src/utils/genderUtils';
import { toVietnameseLunarDateShort } from 'src/utils/lunarDateUtils';
import { formatDateDdMmYyyy } from 'src/utils/dateUtils';
import { cloudinaryImageUrl } from 'src/utils/cloudinaryImageUrl';
import DeceasedHalo from 'src/components/DeceasedHalo/DeceasedHalo';

export type TPersionNode = Omit<Node, 'data' | 'type'> & {
    data: PersonInfo;
    type: 'person';
};

export type PersonNodeProps = Omit<NodeProps, 'data'> & {
    data: PersonInfo & { _id?: string };
    onClick?: (personData: PersonInfo & { _id?: string }) => void;
};
const PersonNode = memo(function PersonNode(props: PersonNodeProps) {
    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (props.onClick) {
            props.onClick(props.data);
        }
    };

    // Get avatar URL or default based on gender
    const male = isMale(props.data.gender);
    const avatarSrc = props.data.avatar && props.data.avatar.trim() !== '' ? props.data.avatar : male ? Avatar_Male : Avatar_Female;
    const displayAvatarSrc = cloudinaryImageUrl(avatarSrc, { width: 100, height: 100 });

    // Format birth date
    const birthDate = props.data.birth ? (typeof props.data.birth === 'string' ? new Date(props.data.birth) : props.data.birth) : null;
    const birthStr = birthDate ? formatDateDdMmYyyy(birthDate) : '';

    // Format death date + lunar conversion
    const deathDate = props.data.death ? (typeof props.data.death === 'string' ? new Date(props.data.death) : props.data.death) : null;
    const deathLunarStr = deathDate ? toVietnameseLunarDateShort(deathDate) : '';

    // Calculate age if dead
    let ageStr = '';
    if (props.data.isDead && props.data.birth && props.data.death) {
        const birth = new Date(props.data.birth);
        const death = new Date(props.data.death);
        let age = death.getFullYear() - birth.getFullYear();
        const m = death.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && death.getDate() < birth.getDate())) {
            age--;
        }
        ageStr = `Hưởng thọ: ${age} tuổi`;
    }

    return (
        <div
            className="relative rounded-[12px] border-2 p-2 text-center transition-[box-shadow,opacity,transform] duration-200 hover:scale-[1.03]"
            style={{
                minWidth: PersonNodeWidth,
                maxWidth: PersonNodeWidth,
                height: PersonNodeHeight,
                backgroundColor: 'var(--card)',
                borderColor: male ? MALE_COLOR : '#ff4d8b',
                boxShadow: male ? '0 0 0 1px rgba(96,165,250,0.12)' : '0 0 0 1px rgba(255,77,139,0.08)',
                transition: 'box-shadow 180ms ease, transform 150ms ease',
            }}
            onClick={handleClick}
        >
            <Handle type="target" position={Position.Top} id={'tt'} style={{ opacity: 0 }} />
            <Image
                src={displayAvatarSrc}
                alt={props.data.name}
                width={50}
                height={50}
                unoptimized={displayAvatarSrc !== avatarSrc}
                className={`rounded-full mx-auto w-[50px] h-[50px] object-cover ${props.data.isDead ? 'grayscale opacity-70' : ''}`}
                onError={(e) => {
                    e.currentTarget.src = male ? Avatar_Male : Avatar_Female;
                }}
            />
            {props.data.isDead && (
                <div className="absolute top-[-5px] left-1/2 transform -translate-x-1/2 z-10">
                    <DeceasedHalo />
                </div>
            )}
            <p className="mt-1 text-[13px] font-semibold leading-tight text-card-foreground">
                {props.data.name}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
                {birthStr}
            </p>
            {deathLunarStr && (
                    <p className="mt-0.5 text-[10px] font-medium text-destructive">
                    {deathLunarStr}
                </p>
            )}
            {ageStr && (
                <p className="text-[10px] text-muted-foreground">
                    {ageStr}
                </p>
            )}
            <Handle type="source" position={Position.Bottom} id={'sb'} style={{ opacity: 0 }} />
        </div>
    );
});

export default PersonNode;
