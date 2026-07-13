  import imidacloprid from '../assets/pesticides/imidacloprid.webp'
  import chlorpyrifos from '../assets/pesticides/chlorpyrifos.webp'
  import lc from '../assets/pesticides/lambda-cyhalothrin.webp'
  import eb from '../assets/pesticides/emamectin-benzoate.webp'
  import thiamethoxam from '../assets/pesticides/thiamethoxam.webp'
  import hexaconazole from '../assets/pesticides/rallis-hexaconazole.webp'
  import mancozeb from '../assets/pesticides/indofil-mancozeb.webp'
  import carbendazim from '../assets/pesticides/carbendazim.webp'
  import glyphosate from '../assets/pesticides/glyphosate.webp'
  import paraquat from '../assets/pesticides/paraquat.webp'
  import pendimethalin from '../assets/pesticides/pendimethalin.webp'
  import acephate from '../assets/pesticides/acephate.webp'


  const pesticides = [
    {
      id: 1,
      name: "Imidacloprid 17.8% SL",
      category: "Insecticide",
      brand: "Bayer",
      price: 650,
      packSize: "250 ml",
      image: imidacloprid,
      stock: "In Stock",
    },
    {
      id: 2,
      name: "Chlorpyrifos 20% EC",
      category: "Insecticide",
      brand: "Coromandel",
      price: 540,
      packSize: "500 ml",
      image: chlorpyrifos,
      stock: "In Stock",
    },
    {
      id: 3,
      name: "Lambda Cyhalothrin 5% EC",
      category: "Insecticide",
      brand: "Syngenta",
      price: 480,
      packSize: "250 ml",
      image: lc,
      stock: "Limited Stock",
    },
    {
      id: 4,
      name: "Emamectin Benzoate 5% SG",
      category: "Insecticide",
      brand: "UPL",
      price: 780,
      packSize: "100 g",
      image: eb,
      stock: "In Stock",
    },
    {
      id: 5,
      name: "Thiamethoxam 25% WG",
      category: "Insecticide",
      brand: "Syngenta",
      price: 860,
      packSize: "100 g",
      image: thiamethoxam,
      stock: "In Stock",
    },
    {
      id: 6,
      name: "Hexaconazole 5% EC",
      category: "Fungicide",
      brand: "Rallis",
      price: 620,
      packSize: "250 ml",
      image: hexaconazole,
      stock: "In Stock",
    },
    {
      id: 7,
      name: "Mancozeb 75% WP",
      category: "Fungicide",
      brand: "Indofil",
      price: 430,
      packSize: "500 g",
      image: mancozeb,
      stock: "Limited Stock",
    },
    {
      id: 8,
      name: "Carbendazim 50% WP",
      category: "Fungicide",
      brand: "BASF",
      price: 520,
      packSize: "500 g",
      image: carbendazim,
      stock: "In Stock",
    },
    {
      id: 9,
      name: "Glyphosate 41% SL",
      category: "Herbicide",
      brand: "Bayer",
      price: 950,
      packSize: "1 L",
      image: glyphosate,
      stock: "In Stock",
    },
    {
      id: 10,
      name: "Paraquat 24% SL",
      category: "Herbicide",
      brand: "UPL",
      price: 890,
      packSize: "1 L",
      image: paraquat,
      stock: "Out of Stock",
    },
    {
      id: 11,
      name: "Pendimethalin 30% EC",
      category: "Herbicide",
      brand: "PI Industries",
      price: 720,
      packSize: "1 L",
      image: pendimethalin,
      stock: "In Stock",
    },
    {
      id: 12,
      name: "Acephate 75% SP",
      category: "Insecticide",
      brand: "Dhanuka",
      price: 680,
      packSize: "500 g",
      image: acephate,
      stock: "Limited Stock",
    },
  ];

  export default pesticides;