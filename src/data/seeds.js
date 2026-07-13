import ps from '../assets/seeds/paddy-seeds.webp'
import cs from '../assets/seeds/cotton-seeds.webp'
import ms from '../assets/seeds/maize-seeds.webp'
import ss from '../assets/seeds/sunflower-seeds.webp'
import gs from '../assets/seeds/groundnut-seeds.webp'
import rgs from '../assets/seeds/red-gram-seeds.webp'
import ggs from '../assets/seeds/green-gram-seeds.webp'
import bgs from '../assets/seeds/black-gram-seeds.webp'
import ths from '../assets/seeds/tomato-hybrid-seeds.webp'
import chs from '../assets/seeds/chilli-hybrid-seeds.webp'
import bhs from '../assets/seeds/brinjal-hybrid-seeds.webp'
import os from '../assets/seeds/okra-seeds.webp'
  
  const seeds = [
    {
      id: 1,
      name: "Paddy Seed (BPT-5204)",
      category: "Paddy",
      brand: "Sri Rama",
      price: 1250,
      packSize: "10 kg",
      image: ps,
      stock: "In Stock",
    },
    {
      id: 2,
      name: "Cotton Seed",
      category: "Cotton",
      brand: "Rasi Seeds",
      price: 920,
      packSize: "450 g",
      image: cs,
      stock: "In Stock",
    },
    {
      id: 3,
      name: "Maize Seed",
      category: "Maize",
      brand: "Pioneer",
      price: 1650,
      packSize: "4 kg",
      image: ms,
      stock: "In Stock",
    },
    {
      id: 4,
      name: "Sunflower Seed",
      category: "Sunflower",
      brand: "Kaveri Seeds",
      price: 980,
      packSize: "2 kg",
      image: ss,
      stock: "Limited Stock",
    },
    {
      id: 5,
      name: "Groundnut Seed",
      category: "Groundnut",
      brand: "Nuziveedu Seeds",
      price: 1450,
      packSize: "10 kg",
      image: gs,
      stock: "In Stock",
    },
    {
      id: 6,
      name: "Red Gram Seed",
      category: "Pulses",
      brand: "Sri Rama",
      price: 1180,
      packSize: "5 kg",
      image: rgs,
      stock: "Out of Stock",
    },
    {
      id: 7,
      name: "Green Gram Seed",
      category: "Pulses",
      brand: "Kaveri Seeds",
      price: 990,
      packSize: "5 kg",
      image: ggs,
      stock: "In Stock",
    },
    {
      id: 8,
      name: "Black Gram Seed",
      category: "Pulses",
      brand: "NSL Seeds",
      price: 1050,
      packSize: "5 kg",
      image: bgs,
      stock: "Limited Stock",
    },
    {
      id: 9,
      name: "Tomato Hybrid Seed",
      category: "Vegetable",
      brand: "Syngenta",
      price: 650,
      packSize: "10 g",
      image: ths,
      stock: "In Stock",
    },
    {
      id: 10,
      name: "Chilli Hybrid Seed",
      category: "Vegetable",
      brand: "Nunhems",
      price: 780,
      packSize: "10 g",
      image: chs,
      stock: "In Stock",
    },
    {
      id: 11,
      name: "Brinjal Hybrid Seed",
      category: "Vegetable",
      brand: "Seminis",
      price: 720,
      packSize: "10 g",
      image: bhs,
      stock: "In Stock",
    },
    {
      id: 12,
      name: "Okra Seed",
      category: "Vegetable",
      brand: "US Agriseeds",
      price: 540,
      packSize: "500 g",
      image: os,
      stock: "Limited Stock",
    },
  ];

  export default seeds;