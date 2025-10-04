'use client'

import { useState, useEffect } from 'react'
import { Search, Heart, Clock, Users, ChefHat, Filter, Star, Share2, BookOpen, Sun, Moon, Play, Timer, ArrowLeft } from 'lucide-react'

// Tipos de dados
interface Recipe {
  id: number
  title: string
  description: string
  image: string
  category: string
  dietType: string[]
  prepTime: number
  servings: number
  difficulty: 'fácil' | 'médio' | 'avançado'
  equipment: string
  calories: number
  protein: number
  carbs: number
  fat: number
  ingredients: string[]
  instructions: string[]
  rating: number
  isPopular?: boolean
  isNew?: boolean
  isRecommended?: boolean
}

// Banco de dados mock com 30+ receitas
const recipesData: Recipe[] = [
  // Café da manhã
  {
    id: 1,
    title: "Panqueca de Aveia Proteica",
    description: "Panqueca saudável rica em proteínas, perfeita para o café da manhã pós-treino.",
    image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400&h=300&fit=crop",
    category: "cafe-da-manha",
    dietType: ["proteica", "sem-gluten"],
    prepTime: 15,
    servings: 2,
    difficulty: "fácil",
    equipment: "fogao",
    calories: 280,
    protein: 18,
    carbs: 32,
    fat: 8,
    ingredients: [
      "1 xícara de aveia em flocos",
      "2 ovos inteiros",
      "1 banana madura",
      "1 scoop de whey protein (baunilha)",
      "1/2 xícara de leite desnatado",
      "1 colher de chá de canela",
      "Mel a gosto"
    ],
    instructions: [
      "Bata todos os ingredientes no liquidificador até formar uma massa homogênea",
      "Aqueça uma frigideira antiaderente em fogo médio",
      "Despeje a massa formando panquecas pequenas",
      "Cozinhe por 2-3 minutos de cada lado até dourar",
      "Sirva com frutas frescas e mel"
    ],
    rating: 4.8,
    isPopular: true
  },
  {
    id: 2,
    title: "Smoothie Verde Detox",
    description: "Smoothie nutritivo com espinafre, frutas e sementes para começar o dia com energia.",
    image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop",
    category: "cafe-da-manha",
    dietType: ["vegana", "detox"],
    prepTime: 5,
    servings: 1,
    difficulty: "fácil",
    equipment: "liquidificador",
    calories: 180,
    protein: 6,
    carbs: 28,
    fat: 7,
    ingredients: [
      "1 xícara de espinafre fresco",
      "1/2 banana congelada",
      "1/2 maçã verde",
      "1 colher de sopa de chia",
      "1 xícara de água de coco",
      "Suco de 1/2 limão",
      "1 colher de chá de gengibre"
    ],
    instructions: [
      "Adicione todos os ingredientes no liquidificador",
      "Bata por 1-2 minutos até ficar cremoso",
      "Ajuste a consistência com mais água de coco se necessário",
      "Sirva imediatamente em um copo gelado",
      "Decore com sementes de chia por cima"
    ],
    rating: 4.6,
    isNew: true
  },
  {
    id: 3,
    title: "Overnight Oats Proteico",
    description: "Aveia que fica pronta durante a noite, rica em proteínas e fibras.",
    image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop",
    category: "cafe-da-manha",
    dietType: ["proteica", "vegetariana"],
    prepTime: 5,
    servings: 1,
    difficulty: "fácil",
    equipment: "geladeira",
    calories: 320,
    protein: 22,
    carbs: 38,
    fat: 9,
    ingredients: [
      "1/2 xícara de aveia em flocos",
      "1 scoop de whey protein",
      "1 colher de sopa de chia",
      "1/2 xícara de leite de amêndoas",
      "1 colher de sopa de pasta de amendoim",
      "1/2 banana fatiada",
      "Canela a gosto"
    ],
    instructions: [
      "Misture aveia, whey protein e chia em um pote",
      "Adicione o leite de amêndoas e misture bem",
      "Acrescente a pasta de amendoim e canela",
      "Cubra com fatias de banana",
      "Deixe na geladeira por pelo menos 4 horas ou durante a noite",
      "Sirva frio pela manhã"
    ],
    rating: 4.7,
    isRecommended: true
  },

  // Almoço e Jantar
  {
    id: 4,
    title: "Salmão Grelhado com Legumes",
    description: "Salmão suculento grelhado acompanhado de legumes coloridos assados.",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
    category: "almoco-jantar",
    dietType: ["proteica", "low-carb"],
    prepTime: 25,
    servings: 2,
    difficulty: "médio",
    equipment: "forno",
    calories: 380,
    protein: 35,
    carbs: 12,
    fat: 22,
    ingredients: [
      "2 filés de salmão (150g cada)",
      "1 abobrinha cortada em fatias",
      "1 pimentão vermelho em tiras",
      "200g de brócolis",
      "2 colheres de sopa de azeite",
      "Sal, pimenta e ervas finas",
      "Suco de 1 limão"
    ],
    instructions: [
      "Pré-aqueça o forno a 200°C",
      "Tempere o salmão com sal, pimenta e limão",
      "Disponha os legumes em uma assadeira com azeite",
      "Tempere os legumes com sal e ervas",
      "Asse por 15 minutos, adicione o salmão",
      "Asse por mais 10-12 minutos até o salmão estar no ponto"
    ],
    rating: 4.9,
    isPopular: true
  },
  {
    id: 5,
    title: "Bowl de Quinoa com Frango",
    description: "Bowl nutritivo com quinoa, frango grelhado e vegetais frescos.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    category: "almoco-jantar",
    dietType: ["proteica", "sem-gluten"],
    prepTime: 30,
    servings: 2,
    difficulty: "médio",
    equipment: "fogao",
    calories: 420,
    protein: 32,
    carbs: 45,
    fat: 12,
    ingredients: [
      "1 xícara de quinoa",
      "300g de peito de frango",
      "1 xícara de rúcula",
      "1 tomate cereja cortado",
      "1/2 abacate fatiado",
      "2 colheres de sopa de azeite",
      "Sal, pimenta e temperos a gosto"
    ],
    instructions: [
      "Cozinhe a quinoa conforme instruções da embalagem",
      "Tempere e grelhe o frango até dourar",
      "Corte o frango em cubos",
      "Monte o bowl com quinoa como base",
      "Adicione rúcula, tomate, abacate e frango",
      "Regue com azeite e temperos"
    ],
    rating: 4.5,
    isRecommended: true
  },

  // Vegetarianas
  {
    id: 6,
    title: "Lasanha de Berinjela",
    description: "Lasanha saudável substituindo a massa por fatias de berinjela.",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop",
    category: "vegetariana",
    dietType: ["vegetariana", "low-carb"],
    prepTime: 45,
    servings: 4,
    difficulty: "médio",
    equipment: "forno",
    calories: 280,
    protein: 18,
    carbs: 15,
    fat: 16,
    ingredients: [
      "2 berinjelas grandes",
      "300g de ricota",
      "200g de mussarela light",
      "2 xícaras de molho de tomate caseiro",
      "1 cebola picada",
      "2 dentes de alho",
      "Manjericão fresco",
      "Sal e pimenta"
    ],
    instructions: [
      "Corte as berinjelas em fatias de 1cm",
      "Grelhe as berinjelas até ficarem macias",
      "Refogue cebola e alho, adicione o molho de tomate",
      "Em uma forma, alterne camadas de berinjela, ricota e molho",
      "Cubra com mussarela e manjericão",
      "Asse a 180°C por 25-30 minutos"
    ],
    rating: 4.4,
    isNew: true
  },

  // Veganas
  {
    id: 7,
    title: "Buddha Bowl Vegano",
    description: "Bowl colorido e nutritivo com grãos, legumes e molho tahine.",
    image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400&h=300&fit=crop",
    category: "vegana",
    dietType: ["vegana", "sem-gluten"],
    prepTime: 35,
    servings: 2,
    difficulty: "médio",
    equipment: "forno",
    calories: 380,
    protein: 14,
    carbs: 52,
    fat: 15,
    ingredients: [
      "1 xícara de grão-de-bico cozido",
      "1 xícara de quinoa",
      "1 beterraba assada",
      "1 cenoura em bastões",
      "1 xícara de couve massageada",
      "2 colheres de sopa de tahine",
      "Suco de 1 limão",
      "Sementes de girassol"
    ],
    instructions: [
      "Cozinhe a quinoa e reserve",
      "Asse a beterraba e cenoura a 200°C por 25 min",
      "Massageie a couve com um pouco de sal",
      "Prepare o molho misturando tahine e limão",
      "Monte o bowl com todos os ingredientes",
      "Regue com o molho e finalize com sementes"
    ],
    rating: 4.6,
    isPopular: true
  },

  // Snacks
  {
    id: 8,
    title: "Energy Balls de Tâmara",
    description: "Bolinhas energéticas naturais com tâmaras, castanhas e cacau.",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
    category: "snacks",
    dietType: ["vegana", "sem-gluten"],
    prepTime: 15,
    servings: 12,
    difficulty: "fácil",
    equipment: "processador",
    calories: 95,
    protein: 3,
    carbs: 12,
    fat: 5,
    ingredients: [
      "1 xícara de tâmaras sem caroço",
      "1/2 xícara de castanha do pará",
      "2 colheres de sopa de cacau em pó",
      "1 colher de chá de essência de baunilha",
      "Coco ralado para decorar"
    ],
    instructions: [
      "Deixe as tâmaras de molho por 10 minutos",
      "Processe as castanhas até virar farinha",
      "Adicione tâmaras, cacau e baunilha",
      "Processe até formar uma massa homogênea",
      "Faça bolinhas com as mãos",
      "Passe no coco ralado e leve à geladeira por 30 min"
    ],
    rating: 4.7,
    isNew: true
  },

  // Air Fryer
  {
    id: 9,
    title: "Batata Doce Chips na Air Fryer",
    description: "Chips crocantes de batata doce temperados, feitos na air fryer.",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=400&h=300&fit=crop",
    category: "air-fryer",
    dietType: ["vegana", "sem-gluten"],
    prepTime: 20,
    servings: 2,
    difficulty: "fácil",
    equipment: "air-fryer",
    calories: 160,
    protein: 2,
    carbs: 37,
    fat: 1,
    ingredients: [
      "2 batatas doces médias",
      "1 colher de chá de azeite",
      "1/2 colher de chá de páprica",
      "Sal a gosto",
      "Pimenta do reino"
    ],
    instructions: [
      "Corte as batatas em fatias finas (2-3mm)",
      "Tempere com azeite, sal, páprica e pimenta",
      "Pré-aqueça a air fryer a 180°C",
      "Coloque as fatias sem sobrepor",
      "Cozinhe por 12-15 minutos, virando na metade",
      "Sirva imediatamente enquanto estão crocantes"
    ],
    rating: 4.3,
    isRecommended: true
  },

  // Sobremesas
  {
    id: 10,
    title: "Mousse de Chocolate Proteico",
    description: "Mousse cremoso de chocolate com whey protein, sem açúcar refinado.",
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400&h=300&fit=crop",
    category: "sobremesas",
    dietType: ["proteica", "low-carb"],
    prepTime: 10,
    servings: 4,
    difficulty: "fácil",
    equipment: "liquidificador",
    calories: 120,
    protein: 15,
    carbs: 8,
    fat: 4,
    ingredients: [
      "1 abacate maduro",
      "2 scoops de whey protein chocolate",
      "2 colheres de sopa de cacau em pó",
      "1/2 xícara de leite de amêndoas",
      "2 colheres de sopa de mel",
      "1 colher de chá de essência de baunilha"
    ],
    instructions: [
      "Bata todos os ingredientes no liquidificador",
      "Misture até obter consistência cremosa",
      "Ajuste doçura com mais mel se necessário",
      "Distribua em taças individuais",
      "Leve à geladeira por 2 horas",
      "Sirva gelado decorado com frutas vermelhas"
    ],
    rating: 4.8,
    isPopular: true
  }
]

// Adicionar mais receitas para completar 30+
const additionalRecipes: Recipe[] = [
  {
    id: 11,
    title: "Wrap de Frango Integral",
    description: "Wrap saudável com tortilla integral, frango desfiado e vegetais.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    category: "almoco-jantar",
    dietType: ["proteica"],
    prepTime: 20,
    servings: 2,
    difficulty: "fácil",
    equipment: "fogao",
    calories: 340,
    protein: 28,
    carbs: 35,
    fat: 12,
    ingredients: [
      "2 tortillas integrais",
      "200g de peito de frango desfiado",
      "1 xícara de alface",
      "1 tomate em cubos",
      "1/4 de cebola roxa",
      "2 colheres de sopa de iogurte grego",
      "Temperos a gosto"
    ],
    instructions: [
      "Tempere e cozinhe o frango até desfiar",
      "Aqueça as tortillas levemente",
      "Espalhe iogurte grego na tortilla",
      "Adicione frango, alface, tomate e cebola",
      "Enrole firmemente e corte ao meio",
      "Sirva imediatamente"
    ],
    rating: 4.4,
    isRecommended: true
  },
  {
    id: 12,
    title: "Salada de Grão-de-Bico",
    description: "Salada proteica e refrescante com grão-de-bico e vegetais.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
    category: "vegetariana",
    dietType: ["vegetariana", "vegana"],
    prepTime: 15,
    servings: 3,
    difficulty: "fácil",
    equipment: "nenhum",
    calories: 220,
    protein: 12,
    carbs: 32,
    fat: 6,
    ingredients: [
      "2 xícaras de grão-de-bico cozido",
      "1 pepino em cubos",
      "2 tomates em cubos",
      "1/2 cebola roxa picada",
      "1/4 xícara de salsinha",
      "3 colheres de sopa de azeite",
      "Suco de 1 limão"
    ],
    instructions: [
      "Misture grão-de-bico, pepino, tomate e cebola",
      "Adicione salsinha picada",
      "Tempere com azeite, limão, sal e pimenta",
      "Misture bem todos os ingredientes",
      "Deixe descansar por 15 minutos",
      "Sirva fresco"
    ],
    rating: 4.2,
    isNew: true
  },
  {
    id: 13,
    title: "Omelete de Claras com Espinafre",
    description: "Omelete leve e proteico feito apenas com claras e espinafre.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop",
    category: "cafe-da-manha",
    dietType: ["proteica", "low-carb"],
    prepTime: 10,
    servings: 1,
    difficulty: "fácil",
    equipment: "fogao",
    calories: 140,
    protein: 20,
    carbs: 4,
    fat: 4,
    ingredients: [
      "4 claras de ovo",
      "1 xícara de espinafre fresco",
      "1 colher de chá de azeite",
      "1/4 de cebola picada",
      "Sal e pimenta a gosto",
      "Ervas finas"
    ],
    instructions: [
      "Refogue a cebola no azeite até dourar",
      "Adicione o espinafre e refogue até murchar",
      "Bata as claras com sal e pimenta",
      "Despeje as claras na frigideira",
      "Adicione o refogado de espinafre",
      "Dobre a omelete ao meio e sirva"
    ],
    rating: 4.1,
    isRecommended: true
  },
  {
    id: 14,
    title: "Peixe Assado com Ervas",
    description: "Filé de peixe branco assado com ervas aromáticas e limão.",
    image: "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=400&h=300&fit=crop",
    category: "almoco-jantar",
    dietType: ["proteica", "low-carb"],
    prepTime: 25,
    servings: 2,
    difficulty: "fácil",
    equipment: "forno",
    calories: 180,
    protein: 32,
    carbs: 2,
    fat: 5,
    ingredients: [
      "2 filés de peixe branco (150g cada)",
      "2 colheres de sopa de azeite",
      "1 limão fatiado",
      "Alecrim fresco",
      "Tomilho fresco",
      "Sal e pimenta",
      "2 dentes de alho"
    ],
    instructions: [
      "Pré-aqueça o forno a 200°C",
      "Tempere o peixe com sal, pimenta e alho",
      "Regue com azeite e ervas frescas",
      "Disponha fatias de limão por cima",
      "Asse por 15-18 minutos",
      "Sirva com salada verde"
    ],
    rating: 4.6,
    isPopular: true
  },
  {
    id: 15,
    title: "Smoothie Bowl de Açaí",
    description: "Bowl cremoso de açaí com frutas frescas e granola caseira.",
    image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=400&h=300&fit=crop",
    category: "cafe-da-manha",
    dietType: ["vegana", "antioxidante"],
    prepTime: 10,
    servings: 1,
    difficulty: "fácil",
    equipment: "liquidificador",
    calories: 280,
    protein: 8,
    carbs: 45,
    fat: 12,
    ingredients: [
      "1 pacote de açaí congelado (100g)",
      "1/2 banana congelada",
      "1/4 xícara de leite de coco",
      "1 colher de sopa de granola",
      "Frutas frescas para decorar",
      "Sementes de chia",
      "Mel a gosto"
    ],
    instructions: [
      "Bata açaí, banana e leite de coco no liquidificador",
      "Misture até obter consistência cremosa",
      "Despeje em uma tigela",
      "Decore com frutas frescas",
      "Adicione granola e sementes de chia",
      "Regue com mel e sirva imediatamente"
    ],
    rating: 4.7,
    isNew: true
  },
  {
    id: 16,
    title: "Hambúrguer de Lentilha",
    description: "Hambúrguer vegano nutritivo feito com lentilhas e vegetais.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    category: "vegana",
    dietType: ["vegana", "proteica"],
    prepTime: 30,
    servings: 4,
    difficulty: "médio",
    equipment: "fogao",
    calories: 220,
    protein: 14,
    carbs: 28,
    fat: 7,
    ingredients: [
      "1 xícara de lentilha cozida",
      "1/2 cebola picada",
      "1 cenoura ralada",
      "2 colheres de sopa de aveia",
      "1 colher de sopa de azeite",
      "Temperos a gosto",
      "Pão integral para servir"
    ],
    instructions: [
      "Refogue cebola e cenoura no azeite",
      "Amasse a lentilha com um garfo",
      "Misture lentilha, refogado e aveia",
      "Tempere com sal, pimenta e ervas",
      "Forme hambúrgueres e grelhe",
      "Sirva no pão com salada"
    ],
    rating: 4.3,
    isRecommended: true
  },
  {
    id: 17,
    title: "Frango na Air Fryer",
    description: "Peito de frango suculento temperado e cozido na air fryer.",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop",
    category: "air-fryer",
    dietType: ["proteica", "low-carb"],
    prepTime: 25,
    servings: 2,
    difficulty: "fácil",
    equipment: "air-fryer",
    calories: 250,
    protein: 35,
    carbs: 2,
    fat: 10,
    ingredients: [
      "2 peitos de frango (150g cada)",
      "2 colheres de sopa de azeite",
      "1 colher de chá de páprica",
      "1 colher de chá de alho em pó",
      "Sal e pimenta",
      "Ervas secas"
    ],
    instructions: [
      "Tempere o frango com todos os temperos",
      "Deixe marinar por 15 minutos",
      "Pré-aqueça a air fryer a 180°C",
      "Cozinhe por 12 minutos de cada lado",
      "Verifique se está bem cozido",
      "Deixe descansar 5 minutos antes de servir"
    ],
    rating: 4.5,
    isPopular: true
  },
  {
    id: 18,
    title: "Pudim de Chia",
    description: "Pudim cremoso de chia com leite de coco e frutas vermelhas.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop",
    category: "sobremesas",
    dietType: ["vegana", "sem-gluten"],
    prepTime: 10,
    servings: 2,
    difficulty: "fácil",
    equipment: "geladeira",
    calories: 180,
    protein: 6,
    carbs: 15,
    fat: 12,
    ingredients: [
      "3 colheres de sopa de chia",
      "1 xícara de leite de coco",
      "2 colheres de sopa de mel",
      "1 colher de chá de baunilha",
      "Frutas vermelhas para decorar",
      "Coco ralado"
    ],
    instructions: [
      "Misture chia, leite de coco, mel e baunilha",
      "Mexa bem para não formar grumos",
      "Deixe descansar por 5 minutos",
      "Mexa novamente e leve à geladeira",
      "Deixe por pelo menos 2 horas",
      "Sirva com frutas vermelhas e coco"
    ],
    rating: 4.4,
    isNew: true
  },
  {
    id: 19,
    title: "Salada de Quinoa com Vegetais",
    description: "Salada nutritiva com quinoa, vegetais coloridos e molho cítrico.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    category: "vegetariana",
    dietType: ["vegetariana", "vegana"],
    prepTime: 25,
    servings: 3,
    difficulty: "fácil",
    equipment: "fogao",
    calories: 280,
    protein: 10,
    carbs: 42,
    fat: 9,
    ingredients: [
      "1 xícara de quinoa",
      "1 pimentão vermelho em cubos",
      "1 pepino em cubos",
      "1/2 xícara de milho",
      "1/4 xícara de hortelã",
      "3 colheres de sopa de azeite",
      "Suco de 1 limão"
    ],
    instructions: [
      "Cozinhe a quinoa conforme embalagem",
      "Deixe esfriar completamente",
      "Misture com pimentão, pepino e milho",
      "Adicione hortelã picada",
      "Tempere com azeite, limão, sal e pimenta",
      "Sirva fresco ou gelado"
    ],
    rating: 4.2,
    isRecommended: true
  },
  {
    id: 20,
    title: "Muffin de Banana Integral",
    description: "Muffin saudável de banana com farinha integral e sem açúcar refinado.",
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400&h=300&fit=crop",
    category: "sobremesas",
    dietType: ["vegetariana"],
    prepTime: 35,
    servings: 12,
    difficulty: "médio",
    equipment: "forno",
    calories: 140,
    protein: 4,
    carbs: 28,
    fat: 3,
    ingredients: [
      "2 xícaras de farinha integral",
      "3 bananas maduras amassadas",
      "1/3 xícara de mel",
      "1/4 xícara de óleo de coco",
      "2 ovos",
      "1 colher de chá de fermento",
      "Canela a gosto"
    ],
    instructions: [
      "Pré-aqueça o forno a 180°C",
      "Misture ingredientes secos em uma tigela",
      "Em outra tigela, misture banana, mel, óleo e ovos",
      "Combine as misturas sem bater demais",
      "Distribua em forminhas de muffin",
      "Asse por 18-20 minutos"
    ],
    rating: 4.3,
    isNew: true
  },
  {
    id: 21,
    title: "Ceviche de Peixe",
    description: "Peixe branco marinado no limão com vegetais frescos.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    category: "almoco-jantar",
    dietType: ["proteica", "low-carb"],
    prepTime: 20,
    servings: 2,
    difficulty: "médio",
    equipment: "nenhum",
    calories: 160,
    protein: 28,
    carbs: 8,
    fat: 2,
    ingredients: [
      "300g de peixe branco em cubos",
      "Suco de 4 limões",
      "1 cebola roxa em fatias finas",
      "1 pimentão em cubos",
      "Coentro fresco",
      "Sal e pimenta",
      "1 batata doce cozida"
    ],
    instructions: [
      "Corte o peixe em cubos pequenos",
      "Marine no suco de limão por 15 minutos",
      "Adicione cebola, pimentão e coentro",
      "Tempere com sal e pimenta",
      "Misture delicadamente",
      "Sirva com batata doce cozida"
    ],
    rating: 4.6,
    isPopular: true
  },
  {
    id: 22,
    title: "Granola Caseira",
    description: "Granola crocante feita em casa com aveia, castanhas e mel.",
    image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop",
    category: "snacks",
    dietType: ["vegetariana"],
    prepTime: 30,
    servings: 10,
    difficulty: "fácil",
    equipment: "forno",
    calories: 180,
    protein: 5,
    carbs: 22,
    fat: 9,
    ingredients: [
      "2 xícaras de aveia em flocos",
      "1/2 xícara de castanhas picadas",
      "1/4 xícara de mel",
      "2 colheres de sopa de óleo de coco",
      "1 colher de chá de canela",
      "1/2 xícara de frutas secas"
    ],
    instructions: [
      "Pré-aqueça o forno a 160°C",
      "Misture aveia, castanhas e canela",
      "Aqueça mel e óleo de coco",
      "Despeje sobre a mistura seca",
      "Espalhe em assadeira e asse por 20 min",
      "Adicione frutas secas após esfriar"
    ],
    rating: 4.5,
    isRecommended: true
  },
  {
    id: 23,
    title: "Sopa de Lentilha",
    description: "Sopa nutritiva e reconfortante de lentilha com vegetais.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    category: "vegetariana",
    dietType: ["vegetariana", "vegana"],
    prepTime: 40,
    servings: 4,
    difficulty: "fácil",
    equipment: "fogao",
    calories: 240,
    protein: 16,
    carbs: 38,
    fat: 4,
    ingredients: [
      "1 xícara de lentilha vermelha",
      "1 cebola picada",
      "2 cenouras em cubos",
      "2 talos de aipo",
      "3 xícaras de caldo de legumes",
      "2 colheres de sopa de azeite",
      "Temperos a gosto"
    ],
    instructions: [
      "Refogue cebola, cenoura e aipo no azeite",
      "Adicione lentilha e caldo de legumes",
      "Tempere com sal, pimenta e ervas",
      "Cozinhe por 25-30 minutos",
      "Bata parte da sopa para engrossar",
      "Sirva quente com pão integral"
    ],
    rating: 4.4,
    isNew: true
  },
  {
    id: 24,
    title: "Tacos de Peixe",
    description: "Tacos saudáveis com peixe grelhado e salada fresca.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    category: "almoco-jantar",
    dietType: ["proteica"],
    prepTime: 25,
    servings: 3,
    difficulty: "médio",
    equipment: "fogao",
    calories: 280,
    protein: 25,
    carbs: 30,
    fat: 8,
    ingredients: [
      "300g de peixe branco",
      "6 tortillas de milho",
      "1 xícara de repolho roxo",
      "1 abacate fatiado",
      "1/4 xícara de coentro",
      "Suco de 2 limões",
      "Molho de pimenta a gosto"
    ],
    instructions: [
      "Tempere e grelhe o peixe",
      "Aqueça as tortillas",
      "Corte o peixe em pedaços",
      "Monte os tacos com peixe, repolho e abacate",
      "Adicione coentro e limão",
      "Sirva com molho de pimenta"
    ],
    rating: 4.7,
    isPopular: true
  },
  {
    id: 25,
    title: "Brownie de Batata Doce",
    description: "Brownie saudável feito com batata doce e cacau, sem farinha.",
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400&h=300&fit=crop",
    category: "sobremesas",
    dietType: ["vegetariana", "sem-gluten"],
    prepTime: 45,
    servings: 9,
    difficulty: "médio",
    equipment: "forno",
    calories: 160,
    protein: 6,
    carbs: 24,
    fat: 6,
    ingredients: [
      "2 batatas doces médias cozidas",
      "1/2 xícara de cacau em pó",
      "1/3 xícara de mel",
      "2 ovos",
      "1/4 xícara de pasta de amendoim",
      "1 colher de chá de baunilha",
      "Nozes picadas"
    ],
    instructions: [
      "Pré-aqueça o forno a 180°C",
      "Amasse as batatas doces",
      "Misture todos os ingredientes",
      "Despeje em forma untada",
      "Adicione nozes por cima",
      "Asse por 25-30 minutos"
    ],
    rating: 4.6,
    isNew: true
  },
  {
    id: 26,
    title: "Salada de Atum",
    description: "Salada proteica com atum, grão-de-bico e vegetais frescos.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
    category: "almoco-jantar",
    dietType: ["proteica"],
    prepTime: 15,
    servings: 2,
    difficulty: "fácil",
    equipment: "nenhum",
    calories: 320,
    protein: 28,
    carbs: 25,
    fat: 12,
    ingredients: [
      "2 latas de atum em água",
      "1 xícara de grão-de-bico",
      "1 xícara de rúcula",
      "1 tomate em cubos",
      "1/2 pepino fatiado",
      "2 colheres de sopa de azeite",
      "Suco de 1 limão"
    ],
    instructions: [
      "Escorra o atum e desfie",
      "Misture com grão-de-bico",
      "Adicione rúcula, tomate e pepino",
      "Tempere com azeite e limão",
      "Tempere com sal e pimenta",
      "Sirva fresco"
    ],
    rating: 4.3,
    isRecommended: true
  },
  {
    id: 27,
    title: "Iogurte com Granola",
    description: "Parfait saudável com iogurte grego, granola e frutas vermelhas.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop",
    category: "cafe-da-manha",
    dietType: ["vegetariana", "proteica"],
    prepTime: 5,
    servings: 1,
    difficulty: "fácil",
    equipment: "nenhum",
    calories: 250,
    protein: 18,
    carbs: 32,
    fat: 8,
    ingredients: [
      "1 xícara de iogurte grego natural",
      "1/4 xícara de granola",
      "1/2 xícara de frutas vermelhas",
      "1 colher de sopa de mel",
      "Sementes de chia",
      "Hortelã para decorar"
    ],
    instructions: [
      "Coloque metade do iogurte no copo",
      "Adicione camada de granola",
      "Coloque frutas vermelhas",
      "Complete com resto do iogurte",
      "Finalize com granola e chia",
      "Regue com mel e decore com hortelã"
    ],
    rating: 4.5,
    isPopular: true
  },
  {
    id: 28,
    title: "Curry de Grão-de-Bico",
    description: "Curry aromático e nutritivo com grão-de-bico e leite de coco.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    category: "vegana",
    dietType: ["vegana", "sem-gluten"],
    prepTime: 35,
    servings: 4,
    difficulty: "médio",
    equipment: "fogao",
    calories: 280,
    protein: 12,
    carbs: 35,
    fat: 12,
    ingredients: [
      "2 xícaras de grão-de-bico cozido",
      "1 lata de leite de coco",
      "1 cebola picada",
      "2 dentes de alho",
      "1 colher de sopa de curry",
      "1 colher de chá de gengibre",
      "Coentro fresco"
    ],
    instructions: [
      "Refogue cebola, alho e gengibre",
      "Adicione curry e refogue por 1 minuto",
      "Acrescente grão-de-bico e leite de coco",
      "Tempere com sal e pimenta",
      "Cozinhe por 15-20 minutos",
      "Finalize com coentro fresco"
    ],
    rating: 4.4,
    isNew: true
  },
  {
    id: 29,
    title: "Pão de Banana Proteico",
    description: "Pão de banana saudável com whey protein e aveia.",
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400&h=300&fit=crop",
    category: "sobremesas",
    dietType: ["proteica", "vegetariana"],
    prepTime: 60,
    servings: 8,
    difficulty: "médio",
    equipment: "forno",
    calories: 180,
    protein: 12,
    carbs: 22,
    fat: 6,
    ingredients: [
      "3 bananas maduras",
      "1 scoop de whey protein",
      "1 xícara de aveia em flocos",
      "2 ovos",
      "1/4 xícara de mel",
      "1 colher de chá de fermento",
      "Canela a gosto"
    ],
    instructions: [
      "Pré-aqueça o forno a 180°C",
      "Amasse as bananas",
      "Misture todos os ingredientes",
      "Despeje em forma untada",
      "Asse por 45-50 minutos",
      "Deixe esfriar antes de desenformar"
    ],
    rating: 4.7,
    isRecommended: true
  },
  {
    id: 30,
    title: "Wrap de Vegetais Grelhados",
    description: "Wrap vegano com vegetais grelhados e molho tahine.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    category: "vegana",
    dietType: ["vegana"],
    prepTime: 25,
    servings: 2,
    difficulty: "fácil",
    equipment: "fogao",
    calories: 260,
    protein: 8,
    carbs: 38,
    fat: 10,
    ingredients: [
      "2 tortillas integrais",
      "1 abobrinha em fatias",
      "1 berinjela em fatias",
      "1 pimentão vermelho",
      "2 colheres de sopa de tahine",
      "Suco de 1 limão",
      "Rúcula fresca"
    ],
    instructions: [
      "Grelhe todos os vegetais até ficarem macios",
      "Misture tahine com limão para fazer molho",
      "Aqueça as tortillas",
      "Espalhe molho na tortilla",
      "Adicione vegetais grelhados e rúcula",
      "Enrole e sirva imediatamente"
    ],
    rating: 4.2,
    isNew: true
  }
]

// Combinar todas as receitas
const allRecipes = [...recipesData, ...additionalRecipes]

// Categorias
const categories = [
  { id: 'cafe-da-manha', name: 'Café da Manhã', icon: '🍳', color: 'from-orange-400 to-yellow-500' },
  { id: 'almoco-jantar', name: 'Almoço & Jantar', icon: '🍽️', color: 'from-green-400 to-emerald-500' },
  { id: 'vegetariana', name: 'Vegetarianas', icon: '🥦', color: 'from-green-500 to-teal-500' },
  { id: 'vegana', name: 'Veganas', icon: '🥗', color: 'from-emerald-400 to-green-600' },
  { id: 'sobremesas', name: 'Sobremesas', icon: '🧁', color: 'from-pink-400 to-rose-500' },
  { id: 'snacks', name: 'Snacks', icon: '⚡', color: 'from-purple-400 to-indigo-500' },
  { id: 'air-fryer', name: 'Air Fryer', icon: '🔥', color: 'from-red-400 to-orange-500' }
]

// Filtros
const dietTypes = ['proteica', 'low-carb', 'vegana', 'vegetariana', 'sem-gluten', 'detox', 'antioxidante']
const prepTimes = [
  { label: 'Até 15 min', value: 15 },
  { label: 'Até 30 min', value: 30 },
  { label: 'Até 1h', value: 60 }
]
const difficulties = ['fácil', 'médio', 'avançado']
const equipments = ['fogao', 'forno', 'air-fryer', 'liquidificador', 'processador', 'geladeira', 'nenhum']

export default function RecipeApp() {
  const [currentView, setCurrentView] = useState<'home' | 'category' | 'recipe' | 'favorites' | 'search'>('home')
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [favorites, setFavorites] = useState<number[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [isGuidedMode, setIsGuidedMode] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  
  // Estados dos filtros
  const [selectedDietTypes, setSelectedDietTypes] = useState<string[]>([])
  const [selectedPrepTime, setSelectedPrepTime] = useState<number | null>(null)
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('')
  const [selectedEquipment, setSelectedEquipment] = useState<string>('')

  // Detectar preferência do sistema para modo escuro
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    setIsDarkMode(mediaQuery.matches)
    
    const handler = (e: MediaQueryListEvent) => setIsDarkMode(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  // Aplicar classe dark no documento
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  // Funções de filtro
  const getFilteredRecipes = () => {
    let filtered = allRecipes

    if (currentView === 'category' && selectedCategory) {
      filtered = filtered.filter(recipe => recipe.category === selectedCategory)
    }

    if (searchQuery) {
      filtered = filtered.filter(recipe => 
        recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.ingredients.some(ingredient => 
          ingredient.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    }

    if (selectedDietTypes.length > 0) {
      filtered = filtered.filter(recipe => 
        selectedDietTypes.some(diet => recipe.dietType.includes(diet))
      )
    }

    if (selectedPrepTime) {
      filtered = filtered.filter(recipe => recipe.prepTime <= selectedPrepTime)
    }

    if (selectedDifficulty) {
      filtered = filtered.filter(recipe => recipe.difficulty === selectedDifficulty)
    }

    if (selectedEquipment) {
      filtered = filtered.filter(recipe => recipe.equipment === selectedEquipment)
    }

    return filtered
  }

  const toggleFavorite = (recipeId: number) => {
    setFavorites(prev => 
      prev.includes(recipeId) 
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    )
  }

  const clearFilters = () => {
    setSelectedDietTypes([])
    setSelectedPrepTime(null)
    setSelectedDifficulty('')
    setSelectedEquipment('')
  }

  const shareRecipe = (recipe: Recipe) => {
    if (navigator.share) {
      navigator.share({
        title: recipe.title,
        text: recipe.description,
        url: window.location.href
      })
    } else {
      // Fallback para copiar para clipboard
      navigator.clipboard.writeText(`${recipe.title} - ${recipe.description}`)
      alert('Receita copiada para a área de transferência!')
    }
  }

  // Componente de Card de Receita
  const RecipeCard = ({ recipe, size = 'normal' }: { recipe: Recipe, size?: 'small' | 'normal' | 'large' }) => {
    const cardSizes = {
      small: 'w-48 h-64',
      normal: 'w-full h-80',
      large: 'w-full h-96'
    }

    return (
      <div 
        className={`${cardSizes[size]} bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
        onClick={() => {
          setSelectedRecipe(recipe)
          setCurrentView('recipe')
        }}
      >
        <div className="relative h-1/2">
          <img 
            src={recipe.image} 
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 right-2 flex gap-2">
            {recipe.isPopular && (
              <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                Popular
              </span>
            )}
            {recipe.isNew && (
              <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                Novo
              </span>
            )}
            {recipe.isRecommended && (
              <span className="bg-purple-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                Recomendado
              </span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation()
              toggleFavorite(recipe.id)
            }}
            className="absolute top-2 left-2 p-2 bg-white/80 dark:bg-gray-800/80 rounded-full hover:bg-white dark:hover:bg-gray-700 transition-colors"
          >
            <Heart 
              className={`w-4 h-4 ${favorites.includes(recipe.id) ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-300'}`} 
            />
          </button>
        </div>
        
        <div className="p-4 h-1/2 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 line-clamp-2">
              {recipe.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-3">
              {recipe.description}
            </p>
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{recipe.prepTime}min</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{recipe.servings}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{recipe.rating}</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Tela Inicial
  const HomeScreen = () => (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-orange-500 bg-clip-text text-transparent mb-4">
          FitRecipes
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Receitas saudáveis e práticas para seu dia a dia
        </p>
      </div>

      {/* Barra de Pesquisa */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Buscar receitas..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setCurrentView('search')}
          className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white"
        />
      </div>

      {/* Destaques do Dia */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Destaques do Dia
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allRecipes.filter(recipe => recipe.isPopular).slice(0, 3).map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      {/* Categorias */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Categorias
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id)
                setCurrentView('category')
              }}
              className={`p-6 rounded-2xl bg-gradient-to-br ${category.color} text-white font-semibold text-center transform transition-all duration-300 hover:scale-105 hover:shadow-lg`}
            >
              <div className="text-3xl mb-2">{category.icon}</div>
              <div className="text-sm">{category.name}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Mais Populares */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Mais Populares
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {allRecipes.filter(recipe => recipe.isPopular).map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} size="small" />
          ))}
        </div>
      </section>

      {/* Novidades */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Novidades
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {allRecipes.filter(recipe => recipe.isNew).map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} size="small" />
          ))}
        </div>
      </section>

      {/* Recomendações */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Recomendações para Você
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allRecipes.filter(recipe => recipe.isRecommended).slice(0, 6).map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>
    </div>
  )

  // Tela de Categoria
  const CategoryScreen = () => {
    const category = categories.find(cat => cat.id === selectedCategory)
    const recipes = getFilteredRecipes()

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCurrentView('home')}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600 dark:text-gray-300" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {category?.icon} {category?.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                {recipes.length} receitas encontradas
              </p>
            </div>
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors"
          >
            <Filter className="w-4 h-4" />
            Filtros
          </button>
        </div>

        {/* Filtros */}
        {showFilters && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">Filtros</h3>
              <button
                onClick={clearFilters}
                className="text-sm text-green-600 hover:text-green-700"
              >
                Limpar filtros
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Tipo de Dieta */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tipo de Dieta
                </label>
                <div className="space-y-2">
                  {dietTypes.map(diet => (
                    <label key={diet} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedDietTypes.includes(diet)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedDietTypes([...selectedDietTypes, diet])
                          } else {
                            setSelectedDietTypes(selectedDietTypes.filter(d => d !== diet))
                          }
                        }}
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-300 capitalize">
                        {diet}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Tempo de Preparo */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tempo de Preparo
                </label>
                <select
                  value={selectedPrepTime || ''}
                  onChange={(e) => setSelectedPrepTime(e.target.value ? Number(e.target.value) : null)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">Qualquer tempo</option>
                  {prepTimes.map(time => (
                    <option key={time.value} value={time.value}>
                      {time.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dificuldade */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Dificuldade
                </label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">Qualquer dificuldade</option>
                  {difficulties.map(difficulty => (
                    <option key={difficulty} value={difficulty}>
                      {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Equipamento */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Equipamento
                </label>
                <select
                  value={selectedEquipment}
                  onChange={(e) => setSelectedEquipment(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">Qualquer equipamento</option>
                  {equipments.map(equipment => (
                    <option key={equipment} value={equipment}>
                      {equipment.charAt(0).toUpperCase() + equipment.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Lista de Receitas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>

        {recipes.length === 0 && (
          <div className="text-center py-12">
            <ChefHat className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-300 mb-2">
              Nenhuma receita encontrada
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Tente ajustar os filtros ou buscar por outros termos
            </p>
          </div>
        )}
      </div>
    )
  }

  // Tela de Receita Individual
  const RecipeScreen = () => {
    if (!selectedRecipe) return null

    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setCurrentView(selectedCategory ? 'category' : 'home')}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* Imagem e Informações Básicas */}
        <div className="relative">
          <img 
            src={selectedRecipe.image} 
            alt={selectedRecipe.title}
            className="w-full h-80 object-cover rounded-2xl"
          />
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => toggleFavorite(selectedRecipe.id)}
              className="p-3 bg-white/90 dark:bg-gray-800/90 rounded-full hover:bg-white dark:hover:bg-gray-700 transition-colors"
            >
              <Heart 
                className={`w-6 h-6 ${favorites.includes(selectedRecipe.id) ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-300'}`} 
              />
            </button>
            <button
              onClick={() => shareRecipe(selectedRecipe)}
              className="p-3 bg-white/90 dark:bg-gray-800/90 rounded-full hover:bg-white dark:hover:bg-gray-700 transition-colors"
            >
              <Share2 className="w-6 h-6 text-gray-600 dark:text-gray-300" />
            </button>
          </div>
        </div>

        {/* Título e Descrição */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {selectedRecipe.title}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            {selectedRecipe.description}
          </p>
          
          {/* Tags de Dieta */}
          <div className="flex flex-wrap gap-2 mb-6">
            {selectedRecipe.dietType.map(diet => (
              <span 
                key={diet}
                className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-medium"
              >
                {diet}
              </span>
            ))}
          </div>
        </div>

        {/* Informações Rápidas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl text-center">
            <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="font-semibold text-gray-900 dark:text-white">{selectedRecipe.prepTime} min</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Preparo</div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl text-center">
            <Users className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="font-semibold text-gray-900 dark:text-white">{selectedRecipe.servings}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Porções</div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl text-center">
            <ChefHat className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="font-semibold text-gray-900 dark:text-white capitalize">{selectedRecipe.difficulty}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Dificuldade</div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl text-center">
            <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <div className="font-semibold text-gray-900 dark:text-white">{selectedRecipe.rating}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Avaliação</div>
          </div>
        </div>

        {/* Informações Nutricionais */}
        <div className="bg-gradient-to-r from-green-50 to-orange-50 dark:from-green-900/20 dark:to-orange-900/20 p-6 rounded-2xl">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Informações Nutricionais (por porção)
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{selectedRecipe.calories}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Calorias</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{selectedRecipe.protein}g</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Proteínas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{selectedRecipe.carbs}g</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Carboidratos</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{selectedRecipe.fat}g</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Gorduras</div>
            </div>
          </div>
        </div>

        {/* Ingredientes */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Ingredientes
          </h3>
          <ul className="space-y-2">
            {selectedRecipe.ingredients.map((ingredient, index) => (
              <li key={index} className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700 dark:text-gray-300">{ingredient}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Modo de Preparo */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Modo de Preparo
            </h3>
            <button
              onClick={() => setIsGuidedMode(true)}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors"
            >
              <Play className="w-4 h-4" />
              Modo Guiado
            </button>
          </div>
          
          <ol className="space-y-4">
            {selectedRecipe.instructions.map((instruction, index) => (
              <li key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-semibold">
                  {index + 1}
                </div>
                <p className="text-gray-700 dark:text-gray-300 pt-1">{instruction}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Modo Guiado */}
        {isGuidedMode && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Modo de Preparo Guiado
                </h3>
                <button
                  onClick={() => {
                    setIsGuidedMode(false)
                    setCurrentStep(0)
                  }}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
                >
                  <X className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                </button>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    Passo {currentStep + 1} de {selectedRecipe.instructions.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <Timer className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-green-600 dark:text-green-400">
                      ~{Math.ceil(selectedRecipe.prepTime / selectedRecipe.instructions.length)} min
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / selectedRecipe.instructions.length) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl mb-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {currentStep + 1}
                  </div>
                  <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed">
                    {selectedRecipe.instructions[currentStep]}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="flex-1 py-3 px-4 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Anterior
                </button>
                <button
                  onClick={() => {
                    if (currentStep < selectedRecipe.instructions.length - 1) {
                      setCurrentStep(currentStep + 1)
                    } else {
                      setIsGuidedMode(false)
                      setCurrentStep(0)
                    }
                  }}
                  className="flex-1 py-3 px-4 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors"
                >
                  {currentStep < selectedRecipe.instructions.length - 1 ? 'Próximo' : 'Finalizar'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  // Tela de Pesquisa
  const SearchScreen = () => {
    const recipes = getFilteredRecipes()

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCurrentView('home')}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600 dark:text-gray-300" />
          </button>
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar receitas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white"
              autoFocus
            />
          </div>
        </div>

        {searchQuery && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Resultados para "{searchQuery}" ({recipes.length})
            </h2>
            
            {recipes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recipes.map(recipe => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-300 mb-2">
                  Nenhuma receita encontrada
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Tente buscar por outros termos ou ingredientes
                </p>
              </div>
            )}
          </div>
        )}

        {!searchQuery && (
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Categorias Populares
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.slice(0, 4).map(category => (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedCategory(category.id)
                      setCurrentView('category')
                    }}
                    className={`p-4 rounded-xl bg-gradient-to-br ${category.color} text-white font-semibold text-center`}
                  >
                    <div className="text-2xl mb-1">{category.icon}</div>
                    <div className="text-sm">{category.name}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Receitas Populares
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allRecipes.filter(recipe => recipe.isPopular).slice(0, 6).map(recipe => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  // Tela de Favoritos
  const FavoritesScreen = () => {
    const favoriteRecipes = allRecipes.filter(recipe => favorites.includes(recipe.id))

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCurrentView('home')}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600 dark:text-gray-300" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              ❤️ Favoritos
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              {favoriteRecipes.length} receitas salvas
            </p>
          </div>
        </div>

        {favoriteRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-300 mb-2">
              Nenhuma receita favorita ainda
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Explore nossas receitas e adicione suas favoritas aqui
            </p>
            <button
              onClick={() => setCurrentView('home')}
              className="px-6 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors"
            >
              Explorar Receitas
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              {currentView !== 'home' && (
                <button
                  onClick={() => setCurrentView('home')}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors md:hidden"
                >
                  <ArrowLeft className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                </button>
              )}
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-orange-500 bg-clip-text text-transparent">
                FitRecipes
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCurrentView('favorites')}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors relative"
              >
                <Heart className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </button>
              
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
              >
                {isDarkMode ? (
                  <Sun className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                ) : (
                  <Moon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'home' && <HomeScreen />}
        {currentView === 'category' && <CategoryScreen />}
        {currentView === 'recipe' && <RecipeScreen />}
        {currentView === 'search' && <SearchScreen />}
        {currentView === 'favorites' && <FavoritesScreen />}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              FitRecipes
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Sua jornada para uma alimentação mais saudável e saborosa
            </p>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
              <span>📱 Disponível em breve na App Store e Google Play</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}