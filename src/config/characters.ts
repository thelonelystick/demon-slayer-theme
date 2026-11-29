import type { ThemeId } from '@/components/SiteProvider';

export type CharacterProfile = {
  theme: ThemeId;
  name: string;
  image: string;
  width: number;
  height: number;
  scale: number;
  position: string;
  cutout: boolean;
  accent: string;
  effect: string;
};

// Supplied cutout portraits are layered directly over the castle. Artwork with
// an opaque background is shown in its own frame so it remains intentional.
// Missing files intentionally render a labeled fallback, never a fake character image.
export const characters: Record<ThemeId, CharacterProfile> = {
  water: { theme:'water', name:'Giyu Tomioka', image:'/characters/water/character.png', width:1086, height:1448, scale:1, position:'50% 50%', cutout:true, accent:'#59c9f5', effect:'waves' },
  flame: { theme:'flame', name:'Kyojuro Rengoku', image:'/characters/flame/character.png', width:1086, height:1448, scale:1, position:'50% 50%', cutout:true, accent:'#ff543e', effect:'flames' },
  thunder: { theme:'thunder', name:'Zenitsu Agatsuma', image:'/characters/thunder/character.png', width:1086, height:1448, scale:1, position:'50% 50%', cutout:true, accent:'#ffc24a', effect:'lightning' },
  wind: { theme:'wind', name:'Sanemi Shinazugawa', image:'/characters/wind/character.png', width:1086, height:1448, scale:1, position:'50% 50%', cutout:true, accent:'#70d6a3', effect:'gusts' },
  mist: { theme:'mist', name:'Muichiro Tokito', image:'/characters/mist/character.png', width:1086, height:1448, scale:1, position:'50% 50%', cutout:true, accent:'#c6a8ff', effect:'mist' },
  sun: { theme:'sun', name:'Tanjiro Kamado', image:'/characters/sun/tanjiro-character.png', width:1086, height:1448, scale:1, position:'50% 50%', cutout:true, accent:'#ffca68', effect:'solar' },
  insect: { theme:'insect', name:'Shinobu Kocho', image:'/characters/insect/character.png', width:1024, height:1536, scale:1, position:'50% 50%', cutout:false, accent:'#e395ff', effect:'butterflies' },
  beast: { theme:'beast', name:'Inosuke Hashibira', image:'/characters/beast/character.png', width:1086, height:1448, scale:1, position:'50% 50%', cutout:false, accent:'#78b9ff', effect:'claws' },
  stone: { theme:'stone', name:'Gyomei Himejima', image:'/characters/stone/character.png', width:1024, height:1536, scale:1, position:'50% 50%', cutout:false, accent:'#d6b89d', effect:'stone' },
  love: { theme:'love', name:'Mitsuri Kanroji', image:'/characters/love/character.png', width:1024, height:1536, scale:1, position:'50% 50%', cutout:false, accent:'#f184b2', effect:'hearts' },
  serpent: { theme:'serpent', name:'Obanai Iguro', image:'/characters/serpent/character.png', width:1086, height:1448, scale:1, position:'50% 50%', cutout:false, accent:'#48bb83', effect:'serpent' },
  flower: { theme:'flower', name:'Kanae Kocho', image:'/characters/flower/character.webp', width:384, height:342, scale:1, position:'50% 50%', cutout:false, accent:'#c69be9', effect:'flowers' },
};
