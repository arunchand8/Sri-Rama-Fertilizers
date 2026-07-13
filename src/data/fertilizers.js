import urea from '../assets/fertilizers/urea.webp'
import dap from '../assets/fertilizers/diammonium-phosphate.webp'
import mop from '../assets/fertilizers/muriate-of-potash.webp'
import npk from '../assets/fertilizers/npk.webp'
import NPK102626 from '../assets/fertilizers/coromandel-npk.webp'  
import ssp from '../assets/fertilizers/single-super-phosphate.webp'
import zs from '../assets/fertilizers/zinc-sulphate.webp'
import ms from '../assets/fertilizers/magnesium-sulphate.webp'
import cn from '../assets/fertilizers/calcium-nitrate.webp'
import npk191919 from '../assets/fertilizers/npk-19-19-19.webp'
import vermicompost from '../assets/fertilizers/vermicompost.webp'
import neemCake from '../assets/fertilizers/neem-cake.webp'

const fertilizers = [
  {
    id: 1,
    name: "Urea",
    category: "Nitrogen Fertilizer",
    brand: "IFFCO",
    price: 266,
    packSize: "45 kg",
    image: urea,
    stock: "In Stock",
  },
  {
    id: 2,
    name: "DAP (Diammonium Phosphate)",
    category: "Phosphatic Fertilizer",
    brand: "Coromandel",
    price: 1350,
    packSize: "50 kg",
    image: dap,
    stock: "In Stock",
  },
  {
    id: 3,
    name: "MOP (Muriate of Potash)",
    category: "Potash Fertilizer",
    brand: "IPL",
    price: 1700,
    packSize: "50 kg",
    image: mop,
    stock: "Limited Stock",
  },
  {
    id: 4,
    name: "NPK 20:20:0:13",
    category: "Complex Fertilizer",
    brand: "IFFCO",
    price: 1450,
    packSize: "50 kg",
    image: npk,
    stock: "In Stock",
  },
  {
    id: 5,
    name: "NPK 10:26:26",
    category: "Complex Fertilizer",
    brand: "Coromandel",
    price: 1580,
    packSize: "50 kg",
    image: NPK102626,
    stock: "In Stock",
  },
  {
    id: 6,
    name: "Single Super Phosphate (SSP)",
    category: "Phosphatic Fertilizer",
    brand: "Paradeep",
    price: 620,
    packSize: "50 kg",
    image: ssp,
    stock: "Limited Stock",
  },
  {
    id: 7,
    name: "Zinc Sulphate",
    category: "Micronutrient",
    brand: "Coromandel",
    price: 480,
    packSize: "5 kg",
    image: zs,
    stock: "In Stock",
  },
  {
    id: 8,
    name: "Magnesium Sulphate",
    category: "Micronutrient",
    brand: "IFFCO",
    price: 420,
    packSize: "5 kg",
    image: ms,
    stock: "In Stock",
  },
  {
    id: 9,
    name: "Calcium Nitrate",
    category: "Water Soluble Fertilizer",
    brand: "Yara",
    price: 1150,
    packSize: "25 kg",
    image: cn,
    stock: "Limited Stock",
  },
  {
    id: 10,
    name: "19:19:19 NPK",
    category: "Water Soluble Fertilizer",
    brand: "IFFCO",
    price: 1350,
    packSize: "25 kg",
    image: npk191919,
    stock: "In Stock",
  },
  {
    id: 11,
    name: "Organic Vermicompost",
    category: "Organic Fertilizer",
    brand: "Sri Rama",
    price: 350,
    packSize: "25 kg",
    image: vermicompost,
    stock: "In Stock",
  },
  {
    id: 12,
    name: "Neem Cake Powder",
    category: "Organic Fertilizer",
    brand: "Sri Rama",
    price: 280,
    packSize: "10 kg",
    image: neemCake,
    stock: "Out of Stock",
  },
];

export default fertilizers;