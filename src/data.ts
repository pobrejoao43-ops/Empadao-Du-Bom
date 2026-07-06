import { Product, Category } from './types';

// @ts-ignore
import logoImg from './assets/images/regenerated_image_1783203603418.png';
// @ts-ignore
import logoHeroImg from './assets/images/regenerated_image_1783203601445.png';
// @ts-ignore
import grandeImg from './assets/images/empadao_grande_1783129423911.jpg';
// @ts-ignore
import medioImg from './assets/images/empadao_medio_1783129435167.jpg';
// @ts-ignore
import pequenaImg from './assets/images/empada_pequena_1783129444839.jpg';

// Let's import the generated image URLs directly or reference their exact paths via imports
export const LOGO_IMAGE = logoImg;
export const HERO_LOGO_IMAGE = logoHeroImg;

export const CATEGORIES: Category[] = [
  {
    id: 'grandes',
    title: 'Empadões Grandes',
    weightInfo: '1,800 kg',
    subtitle: 'Perfeito para compartilhar com a família ou amigos. Serve de 6 a 8 pessoas.'
  },
  {
    id: 'medios',
    title: 'Empadões Médios',
    weightInfo: '450 g',
    subtitle: 'Ideal para uma refeição individual farta ou para duas pessoas. Saboroso e prático.'
  },
  {
    id: 'empadas',
    title: 'Empadas',
    weightInfo: '130 g',
    subtitle: 'Apenas caixa com 9 unidades. Você pode mesclar os sabores como desejar!'
  }
];

export const PRODUCTS: Product[] = [
  // Empadões Grandes
  {
    id: 'grande-frango',
    name: 'Empadão de Frango com Requeijão',
    description: 'Recheio farto de peito de frango desfiado artesanalmente, temperado com especiarias da casa e muito requeijão cremoso.',
    price: 95.00,
    category: 'grandes',
    weight: '1,800 kg',
    flavor: 'Frango com Requeijão',
    image: grandeImg
  },
  {
    id: 'grande-camarao',
    name: 'Empadão de Camarão com Requeijão ou Catupiry',
    description: 'Camarões selecionados salteados com temperos frescos, cobertos com uma camada generosa de Requeijão Cremoso ou legítimo Catupiry.',
    price: 145.00,
    category: 'grandes',
    weight: '1,800 kg',
    flavor: 'Camarão com Requeijão/Catupiry',
    image: grandeImg
  },

  // Empadões Médios
  {
    id: 'medio-frango',
    name: 'Empadão Médio de Frango com Requeijão',
    description: 'O clássico de frango desfiado temperado com ervas e requeijão cremoso, em uma porção perfeita de 450g.',
    price: 28.00,
    category: 'medios',
    weight: '450 g',
    flavor: 'Frango com Requeijão',
    image: medioImg
  },
  {
    id: 'medio-camarao',
    name: 'Empadão Médio de Camarão com Requeijão ou Catupiry',
    description: 'Nossa receita especial de camarões frescos com creme de Catupiry ou Requeijão em porção média individual ou para compartilhar.',
    price: 35.00,
    category: 'medios',
    weight: '450 g',
    flavor: 'Camarão com Requeijão/Catupiry',
    image: medioImg
  },
  {
    id: 'medio-linguica',
    name: 'Empadão Médio de Linguiça Blumenau com Catupiry',
    description: 'Sabor marcante e tradicional da linguiça Blumenau defumada artesanalmente com a suavidade do verdadeiro Catupiry.',
    price: 35.00,
    category: 'medios',
    weight: '450 g',
    flavor: 'Linguiça Blumenau com Catupiry',
    image: medioImg
  },

  // Empadas Individuais (130g)
  {
    id: 'empada-frango',
    name: 'Empada de Frango com Requeijão',
    description: 'Recheio úmido e suculento de frango temperado com requeijão na massa que desmancha na boca.',
    price: 7.00,
    category: 'empadas',
    weight: '130 g',
    flavor: 'Frango com Requeijão',
    image: pequenaImg
  },
  {
    id: 'empada-camarao',
    name: 'Empada de Camarão com Requeijão ou Catupiry',
    description: 'Camarões selecionados bem temperados with o legítimo Catupiry ou requeijão, envolvidos em nossa massa podre artesanal.',
    price: 9.00,
    category: 'empadas',
    weight: '130 g',
    flavor: 'Camarão com Requeijão/Catupiry',
    image: pequenaImg
  },
  {
    id: 'empada-linguica',
    name: 'Empada de Linguiça Blumenau com Catupiry',
    description: 'A queridinha da região, combinando a linguiça Blumenau com a cremosidade do Catupiry.',
    price: 9.00,
    category: 'empadas',
    weight: '130 g',
    flavor: 'Linguiça Blumenau com Catupiry',
    image: pequenaImg
  }
];
