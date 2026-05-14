import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Pratica, PraticaDocument } from './pratica.model';

@Injectable()
export class PraticaService {
  constructor(
    @InjectModel(Pratica.name)
    private praticaModel: Model<PraticaDocument>,
  ) {}

  async cadastrar(dados: any) {
    const novaPratica = new this.praticaModel(dados);
    return novaPratica.save();
  }

  async listarHistorico(filtros: any) {
    const consulta: any = {};

    if (filtros.nomeUsuario) {
      consulta.nomeUsuario = filtros.nomeUsuario;
    }

    if (filtros.tipo) {
      consulta.tipo = filtros.tipo;
    }

    if (filtros.dataInicial || filtros.dataFinal) {
      consulta.data = {};

      if (filtros.dataInicial) {
        consulta.data.$gte = filtros.dataInicial;
      }

      if (filtros.dataFinal) {
        consulta.data.$lte = filtros.dataFinal;
      }
    }

    return this.praticaModel.find(consulta).exec();
  }

  async gerarEstatisticas() {
    const praticas = await this.praticaModel.find().exec();

    const totalGeral = praticas.length;
    const totalPorTipo: any = {};
    const totalPorUsuario: any = {};

    praticas.forEach((pratica) => {
      totalPorTipo[pratica.tipo] = (totalPorTipo[pratica.tipo] || 0) + 1;
      totalPorUsuario[pratica.nomeUsuario] =
        (totalPorUsuario[pratica.nomeUsuario] || 0) + 1;
    });

    const tipoMaisRegistrado =
      Object.keys(totalPorTipo).length > 0
        ? Object.keys(totalPorTipo).reduce((a, b) =>
            totalPorTipo[a] > totalPorTipo[b] ? a : b,
          )
        : null;

    const usuarioMaisAtivo =
      Object.keys(totalPorUsuario).length > 0
        ? Object.keys(totalPorUsuario).reduce((a, b) =>
            totalPorUsuario[a] > totalPorUsuario[b] ? a : b,
          )
        : null;

    const hoje = new Date();
    const dataLimite = new Date();
    dataLimite.setDate(hoje.getDate() - 30);

    const registrosUltimos30Dias = praticas.filter((pratica) => {
      const dataPratica = new Date(pratica.data);
      return dataPratica >= dataLimite && dataPratica <= hoje;
    });

    const mediaDiariaUltimos30Dias = registrosUltimos30Dias.length / 30;

    return {
      tipoMaisRegistrado,
      usuarioMaisAtivo,
      totalPorTipo,
      totalGeral,
      mediaDiariaUltimos30Dias,
    };
  }
}