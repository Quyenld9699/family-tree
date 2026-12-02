import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, UseGuards } from '@nestjs/common';
import { ParentChildService } from './parent-child.service.js';
import { CreateParentChildDto } from './dto/create-parent-child.dto.js';
import { UpdateParentChildDto } from './dto/update-parent-child.dto.js';
import { ApiOperation, ApiParam, ApiResponse, ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ParentChild } from './schemas/parent-child.schema.js';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { UserRoles } from '../../constants/index.js';

@ApiTags('Parent-Child Relationships')
@ApiBearerAuth()
@Controller('parent-child')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class ParentChildController {
    constructor(private readonly parentChildService: ParentChildService) {}

    @Post()
    @Roles(UserRoles.ADMIN, UserRoles.EDITOR)
    @ApiOperation({ summary: 'Create a new parent-child relationship' })
    @ApiResponse({
        status: HttpStatus.CREATED,
        description: 'Parent-child relationship successfully created',
        type: ParentChild,
    })
    create(@Body() createParentChildDto: CreateParentChildDto) {
        return this.parentChildService.create(createParentChildDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all parent-child relationships' })
    @ApiResponse({
        status: HttpStatus.OK,
        description: 'Return all parent-child relationships',
        type: [ParentChild],
    })
    findAll() {
        return this.parentChildService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a parent-child relationship by id' })
    @ApiParam({ name: 'id', description: 'Parent-child relationship ID' })
    @ApiResponse({
        status: HttpStatus.OK,
        description: 'Return a parent-child relationship by id',
        type: ParentChild,
    })
    @ApiResponse({
        status: HttpStatus.NOT_FOUND,
        description: 'Parent-child relationship not found',
    })
    findOne(@Param('id') id: string) {
        return this.parentChildService.findOne(id);
    }

    @Get('parent/:parentId')
    @ApiOperation({ summary: 'Get all children for a specific parent' })
    @ApiParam({ name: 'parentId', description: 'Parent ID (Spouse relationship ID)' })
    @ApiResponse({
        status: HttpStatus.OK,
        description: 'Return all children for a parent',
        type: [ParentChild],
    })
    @ApiResponse({
        status: HttpStatus.NOT_FOUND,
        description: 'Parent not found',
    })
    findByParent(@Param('parentId') parentId: string) {
        return this.parentChildService.findByParent(parentId);
    }

    @Get('child/:childId')
    @ApiOperation({ summary: 'Get parents for a specific child' })
    @ApiParam({ name: 'childId', description: 'Child ID' })
    @ApiResponse({
        status: HttpStatus.OK,
        description: 'Return all parent relationships for a child',
        type: [ParentChild],
    })
    @ApiResponse({
        status: HttpStatus.NOT_FOUND,
        description: 'Child not found',
    })
    findByChild(@Param('childId') childId: string) {
        return this.parentChildService.findByChild(childId);
    }

    @Patch(':id')
    @Roles(UserRoles.ADMIN, UserRoles.EDITOR)
    @ApiOperation({ summary: 'Update a parent-child relationship' })
    @ApiParam({ name: 'id', description: 'Parent-child relationship ID' })
    @ApiResponse({
        status: HttpStatus.OK,
        description: 'Parent-child relationship successfully updated',
        type: ParentChild,
    })
    @ApiResponse({
        status: HttpStatus.NOT_FOUND,
        description: 'Parent-child relationship not found',
    })
    update(@Param('id') id: string, @Body() updateParentChildDto: UpdateParentChildDto) {
        return this.parentChildService.update(id, updateParentChildDto);
    }

    @Delete(':id')
    @Roles(UserRoles.ADMIN, UserRoles.EDITOR)
    @ApiOperation({ summary: 'Delete a parent-child relationship' })
    @ApiParam({ name: 'id', description: 'Parent-child relationship ID' })
    @ApiResponse({
        status: HttpStatus.OK,
        description: 'Parent-child relationship successfully deleted',
    })
    @ApiResponse({
        status: HttpStatus.NOT_FOUND,
        description: 'Parent-child relationship not found',
    })
    remove(@Param('id') id: string) {
        return this.parentChildService.remove(id);
    }
}
