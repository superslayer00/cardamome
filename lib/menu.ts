export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number; // en centimes
};

export type MenuSection = {
  title: string;
  dishes: Dish[];
};

export const menu: MenuSection[] = [
  {
    title: "Entrées",
    dishes: [
      {
        id: "veloute-potimarron",
        name: "Velouté de potimarron",
        description: "Éclats de noisettes torréfiées",
        price: 700,
      },
      {
        id: "oeufs-mimosa",
        name: "Œufs mimosa",
        description: "Mayonnaise à la moutarde ancienne",
        price: 600,
      },
      {
        id: "burrata-tomates",
        name: "Burrata et tomates confites",
        description: "Huile d'olive, basilic frais",
        price: 900,
      },
    ],
  },
  {
    title: "Plats",
    dishes: [
      {
        id: "poulet-roti",
        name: "Poulet rôti aux herbes",
        description: "Pommes de terre au jus",
        price: 1700,
      },
      {
        id: "risotto-champignons",
        name: "Risotto aux champignons",
        description: "Parmesan, persil plat",
        price: 1500,
      },
      {
        id: "cabillaud-citron",
        name: "Cabillaud rôti, beurre citronné",
        description: "Écrasé de courgettes",
        price: 1900,
      },
      {
        id: "burger-bistrot",
        name: "Burger du bistrot",
        description: "Bœuf français, cheddar, frites maison",
        price: 1600,
      },
    ],
  },
  {
    title: "Desserts",
    dishes: [
      {
        id: "creme-brulee",
        name: "Crème brûlée à la vanille",
        description: "Vanille de Madagascar",
        price: 700,
      },
      {
        id: "tarte-pommes",
        name: "Tarte fine aux pommes",
        description: "Boule de glace vanille",
        price: 650,
      },
      {
        id: "mousse-chocolat",
        name: "Mousse au chocolat",
        description: "Chocolat noir 70 %",
        price: 600,
      },
    ],
  },
  {
    title: "Boissons",
    dishes: [
      {
        id: "limonade-maison",
        name: "Limonade maison",
        description: "Citron, gingembre, menthe",
        price: 400,
      },
      {
        id: "eau-petillante",
        name: "Eau pétillante",
        description: "50 cl",
        price: 300,
      },
      {
        id: "cafe-gourmand",
        name: "Café gourmand",
        description: "Café et trois mignardises",
        price: 600,
      },
    ],
  },
];
