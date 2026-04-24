import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import { UsuariosModule } from './usuarios/usuarios.module';



@Module({
  controllers: [AppController],
  providers: [AppService, PrismaService],
  imports: [UsuariosModule],
})
export class AppModule {}
