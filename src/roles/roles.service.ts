import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from './entities/role.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
  ) {}

  async create(createRoleDto: CreateRoleDto) {
    try {
      const createRole = this.roleRepository.create(createRoleDto);
      return await this.roleRepository.save(createRole);
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new BadRequestException('name duplicate');
      }
      return error;
    }
  }

  async findAll() {
    return await this.roleRepository.find();
  }

  async findOne(id: string) {
    const foundRole = await this.roleRepository.findOne({ where: { id } });
    if (!foundRole) {
      throw new BadRequestException('No found role');
    }
    return foundRole;
  }

  async update(id: string, updateRoleDto: UpdateRoleDto) {
    const updateRole = await this.roleRepository.preload({
      id,
      ...updateRoleDto,
    });
    if (!updateRole) {
      throw new NotFoundException(`Role no found`);
    }
    return this.roleRepository.save(updateRole);
  }

  async remove(id: string) {
    const role = await this.findOne(id);
    return await this.roleRepository.delete(role.id);
  }
}
