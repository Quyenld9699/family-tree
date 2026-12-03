import { Transform } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class AdminGalleryQueryDto {
    @IsOptional()
    @IsString()
    @MaxLength(120)
    q?: string;

    @IsOptional()
    @IsString()
    @MaxLength(180)
    folder?: string;

    @IsOptional()
    @IsIn(['all', 'linked', 'unlinked'])
    linked: 'all' | 'linked' | 'unlinked' = 'all';

    @IsOptional()
    @IsIn(['createdAt', 'bytes'])
    sort: 'createdAt' | 'bytes' = 'createdAt';

    @IsOptional()
    @IsIn(['asc', 'desc'])
    order: 'asc' | 'desc' = 'desc';

    @IsOptional()
    @Transform(({ value }) => Number(value))
    @IsInt()
    @Min(1)
    @Max(100)
    limit = 30;

    @IsOptional()
    @IsString()
    @MaxLength(512)
    cursor?: string;

    @IsOptional()
    @Transform(({ value }) => value === true || value === 'true')
    @IsBoolean()
    refresh?: boolean;
}
