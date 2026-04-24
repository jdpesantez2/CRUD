import { Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsuariosService {
  constructor(private readonly PrismaUsuarios: PrismaService){}

  create(CreateUsuarioDto : CreateUsuarioDto) {
    return this.PrismaUsuarios.user.create({data : CreateUsuarioDto});
  }

  findAll() {
    return this.PrismaUsuarios.user.findMany();
  }

   findOne(id: number) {
    return this.PrismaUsuarios.user.findUnique({where:{id}});
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    return this.PrismaUsuarios.user.update({where:{id}, data: updateUsuarioDto});;
  }

  remove(id: number) {
    return this.PrismaUsuarios.user.delete({where:{id}});
  }
}
