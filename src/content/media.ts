import hederPhoto from '@/assets/images/heder-santos.webp';
import brandOrigin from '@/assets/images/imagem-alma.webp';
import portLogistics from '@/assets/images/port-logistics.webp';
import projectBoard from '@/assets/images/project-board.webp';
import trainingRoom from '@/assets/images/academy-training-room.webp';
import warehouseSupply from '@/assets/images/warehouse-supply.webp';
import type { SiteImage } from './types';

export const media = {
  portLogistics: {
    src: portLogistics,
    alt: 'Terminal portuário de contêineres e logística internacional ao entardecer',
  },
  warehouseSupply: {
    src: warehouseSupply,
    alt: 'Centro de distribuição industrial organizado com corredores de armazenagem',
  },
  projectBoard: {
    src: projectBoard,
    alt: 'Sala executiva com quadro estruturado de planejamento de projetos e indicadores',
  },
  trainingRoom: {
    src: trainingRoom,
    alt: 'Sala de treinamento corporativo da Wolflower Academy durante capacitação prática',
  },
  /** Uso exclusivo da seção "Da ideia ao símbolo", na página Quem somos. */
  brandOrigin: {
    src: brandOrigin,
    alt: 'Ilustração da origem da Wolflower: uma loba sentada com flores, diante do planeta Terra cercado de anéis de conexão',
  },
  hederPhoto: {
    src: hederPhoto,
    alt: 'Heder Santos, cofundador da Wolflower, em uma reunião de trabalho',
  },
} satisfies Record<string, SiteImage>;
