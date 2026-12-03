import { Transform } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Max, Min } from 'class-validator';

export class OptimizeGalleryImageDto {
    @IsOptional()
    @Transform(({ value }) => Number(value))
    @IsInt()
    @Min(1)
    @Max(6000)
    maxWidth?: number;

    @IsOptional()
    @Transform(({ value }) => Number(value))
    @IsInt()
    @Min(1)
    @Max(6000)
    maxHeight?: number;

    @IsOptional()
    @IsIn(['auto:good', 'auto:best'])
    quality: 'auto:good' | 'auto:best' = 'auto:good';
}
