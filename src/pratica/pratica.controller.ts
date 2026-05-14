import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { PraticaService } from './pratica.service';

@Controller()
export class PraticaController {
  constructor(private readonly praticaService: PraticaService) {}

  @Post('pratica')
  cadastrarPratica(@Body() dados: any) {
    return this.praticaService.cadastrar(dados);
  }

  @Get('historico')
  listarHistorico(@Query() filtros: any) {
    return this.praticaService.listarHistorico(filtros);
  }

  @Get('estatisticas')
  gerarEstatisticas() {
    return this.praticaService.gerarEstatisticas();
  }
}