// Below all the data for our Menu
import images from './images';

const wines = [
  {
    title: 'Veuve Clicquot La Grande Dame',
    price: '$219.99',
    tags: 'FRANCE | Bottle/750ml.',
  },
  {
    title: 'Ruinart Blanc de Blancs Second Skin',
    price: '$114.99',
    tags: 'FRANCE | Bottle/750ml.',
  },
  {
    title: 'Dom Ruinart Blanc de Blancs',
    price: '$319.99',
    tags: 'FRANCE | Bottle/750ml.',
  },
  {
    title: 'Ruinart Rose Champagne',
    price: '$109.99',
    tags: 'FRANCE |(Magnum 1.5)',
  },
  {
    title: 'Dom Ruinart Rose',
    price: '$359.99',
    tags: 'FRANCE | Bottle/750ml.',
  },
];

const cocktails = [
  {
    title: 'Truffles Fine Panier',
    price: '$219.99',
    tags: 'Champagne & Truffles Gift Basket - Veuve | 750 ml.',
  },
  {
    title: "A Taste of France",
    price: '$119.95 ',
    tags: 'Black Pepper Pâté | Jambon de Bayonne | Saucisson Sec | French Salami.',
  },
  {
    title: 'Le Tour de France',
    price: '$129.95 ',
    tags: 'Smoked Salmon | Cheese | Pork Pâté | Trout Roe | French Blinis.',
  },
  {
    title: '"Versailles" Old French',
    price: '$343.14',
    tags: 'farmhouse cheese | rosemary crisps | pork pâté.',
  },
  {
    title: 'Les 3 Petits Cochons Gourmets',
    price: '$180',
    tags: 'Snacks | wine | Seasonings | Meat | Cheese.',
  },
];

const awards = [
  {
    imgUrl: images.award02,
    title: 'Bib Gourmond',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur.',
  },
  {
    imgUrl: images.award01,
    title: 'Rising Star',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur.',
  },
  {
    imgUrl: images.award05,
    title: 'AA Hospitality',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur.',
  },
  {
    imgUrl: images.award03,
    title: 'Outstanding Chef',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur.',
  },
];

const data = {
wines,
cocktails,
awards,
};


export default data;