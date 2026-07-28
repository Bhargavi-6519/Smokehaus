// Centralized image imports.
// Hero and ingredient images are now local assets; the rest are still Pexels placeholders.

import heroBurgerImage from './assets/image.png';

import ingredientTopBun from './assets/1_top_bun.png';
import ingredientLettuce from './assets/2_lettuce.png';
import ingredientTomato from './assets/3_tomato.png';
import ingredientOnion from './assets/4_onion.png';
import ingredientPickle from './assets/5_pickle.png';
import ingredientCheese from './assets/6_cheese.png';
import ingredientPatty from './assets/7_patty.png';
import ingredientBottomBun from './assets/8_bottom_bun.png';

export const IMAGES = {
  // Hero — signature loaded burger
  heroBurger: heroBurgerImage,

  // Promo panel — burger close-up
  promoBurger:
    'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=900',

  // Tile 2 — best burgers in town
  tileBurger:
    'https://images.pexels.com/photos/156529/pexels-photo-156529.jpeg?auto=compress&cs=tinysrgb&w=800',

  // Testimonial — customer portrait
  customer:
    'https://images.pexels.com/photos/769733/pexels-photo-769733.jpeg?auto=compress&cs=tinysrgb&w=400',

  // Footer strip — fries
  fries:
    'https://images.pexels.com/photos/115740/pexels-photo-115740.jpeg?auto=compress&cs=tinysrgb&w=800',

  // Tile 1 — fries small icon image
  friesSmall:
    'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=400',

  // Ingredient layers for the scroll-assembly section
  // Now using your own sliced burger layers instead of stock photos
  ingredientTopBun: ingredientTopBun,
  ingredientCheese: ingredientCheese,
  ingredientTomato: ingredientTomato,
  ingredientOnion: ingredientOnion,
  ingredientBacon: ingredientPickle,
  ingredientPatty: ingredientPatty,
  ingredientLettuce: ingredientLettuce,
  ingredientBottomBun: ingredientBottomBun,
} as const;