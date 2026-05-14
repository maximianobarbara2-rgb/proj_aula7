import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { PraticaModule } from './pratica/pratica.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb://localhost:27017/praticas_sustentaveis',
    ),

    PraticaModule,
  ],
})
export class AppModule {}