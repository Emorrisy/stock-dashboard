export const drinksData = [
  // Hot Coffees
  {
    id: 1,
    name: "Caffè Americano",
    category: "Hot Coffees",
    description: "Espresso shots topped with hot water create a light layer of crema culminating in this wonderfully rich cup with depth and nuance.",
    size: ["Short", "Tall", "Grande", "Venti"],
    ingredients: [
      "Espresso",
      "Hot Water"
    ],
    recipe: [
      "Pull 2-4 espresso shots depending on size",
      "Add hot water to fill the cup",
      "Serve immediately"
    ],
    calories: "15 cal",
    caffeine: "225 mg"
  },
  {
    id: 2,
    name: "Caffè Latte",
    category: "Hot Coffees",
    description: "Our dark, rich espresso balanced with steamed milk and a light layer of foam.",
    size: ["Short", "Tall", "Grande", "Venti"],
    ingredients: [
      "Espresso",
      "2% Milk",
      "Steamed Milk Foam"
    ],
    recipe: [
      "Pull espresso shots into cup",
      "Steam milk to 150-155°F",
      "Pour steamed milk over espresso",
      "Top with a thin layer of foam"
    ],
    calories: "190 cal",
    caffeine: "150 mg"
  },
  {
    id: 3,
    name: "Cappuccino",
    category: "Hot Coffees",
    description: "Dark, rich espresso lies in wait under a smoothed and stretched layer of thick milk foam.",
    size: ["Short", "Tall", "Grande", "Venti"],
    ingredients: [
      "Espresso",
      "2% Milk",
      "Milk Foam"
    ],
    recipe: [
      "Pull espresso shots into cup",
      "Steam milk to create extra foam",
      "Pour steamed milk over espresso",
      "Top with thick layer of foam (about 1 inch)"
    ],
    calories: "140 cal",
    caffeine: "150 mg"
  },
  {
    id: 4,
    name: "Caramel Macchiato",
    category: "Hot Coffees",
    description: "Freshly steamed milk with vanilla-flavored syrup marked with espresso and topped with a caramel drizzle.",
    size: ["Short", "Tall", "Grande", "Venti"],
    ingredients: [
      "Vanilla Syrup",
      "2% Milk",
      "Espresso",
      "Caramel Drizzle"
    ],
    recipe: [
      "Add vanilla syrup to cup",
      "Steam milk and pour into cup",
      "Pull espresso shots",
      "Pour espresso through the milk foam",
      "Top with caramel drizzle in crosshatch pattern"
    ],
    calories: "250 cal",
    caffeine: "150 mg"
  },
  {
    id: 5,
    name: "White Chocolate Mocha",
    category: "Hot Coffees",
    description: "Our signature espresso meets white chocolate sauce and steamed milk, then is finished off with sweetened whipped cream.",
    size: ["Short", "Tall", "Grande", "Venti"],
    ingredients: [
      "White Chocolate Mocha Sauce",
      "Espresso",
      "2% Milk",
      "Whipped Cream"
    ],
    recipe: [
      "Add white chocolate mocha sauce to cup",
      "Pull espresso shots over sauce",
      "Stir to combine",
      "Steam milk and pour into cup",
      "Top with whipped cream"
    ],
    calories: "430 cal",
    caffeine: "150 mg"
  },
  {
    id: 6,
    name: "Pumpkin Spice Latte",
    category: "Hot Coffees",
    description: "Our signature espresso and steamed milk with the celebrated flavor combination of pumpkin, cinnamon, nutmeg and clove.",
    size: ["Tall", "Grande", "Venti"],
    ingredients: [
      "Pumpkin Spice Sauce",
      "Espresso",
      "2% Milk",
      "Whipped Cream",
      "Pumpkin Spice Topping"
    ],
    recipe: [
      "Add pumpkin spice sauce to cup",
      "Pull espresso shots",
      "Steam milk to 150-155°F",
      "Pour steamed milk into cup and stir",
      "Top with whipped cream",
      "Sprinkle pumpkin spice topping"
    ],
    calories: "380 cal",
    caffeine: "150 mg"
  },

  // Cold Coffees
  {
    id: 7,
    name: "Iced Coffee",
    category: "Cold Coffees",
    description: "Freshly brewed Starbucks Iced Coffee Blend served chilled and sweetened over ice.",
    size: ["Tall", "Grande", "Venti", "Trenta"],
    ingredients: [
      "Iced Coffee",
      "Classic Syrup",
      "Ice"
    ],
    recipe: [
      "Fill cup with ice to the top line",
      "Add classic syrup",
      "Pour iced coffee to the top",
      "Stir well"
    ],
    calories: "80 cal",
    caffeine: "165 mg"
  },
  {
    id: 8,
    name: "Cold Brew",
    category: "Cold Coffees",
    description: "Created by steeping medium-to-coarse ground coffee in room temperature water for 20 hours.",
    size: ["Tall", "Grande", "Venti", "Trenta"],
    ingredients: [
      "Cold Brew Coffee",
      "Water",
      "Ice"
    ],
    recipe: [
      "Fill cup with ice",
      "Pour cold brew concentrate",
      "Add water to dilute",
      "Serve immediately"
    ],
    calories: "5 cal",
    caffeine: "205 mg"
  },
  {
    id: 9,
    name: "Vanilla Sweet Cream Cold Brew",
    category: "Cold Coffees",
    description: "Our slow-steeped custom blend of Starbucks Cold Brew coffee accented with vanilla and topped with a delicate float of house-made vanilla sweet cream.",
    size: ["Tall", "Grande", "Venti", "Trenta"],
    ingredients: [
      "Cold Brew Coffee",
      "Vanilla Syrup",
      "Vanilla Sweet Cream",
      "Ice"
    ],
    recipe: [
      "Fill cup with ice",
      "Add vanilla syrup",
      "Pour cold brew",
      "Top with vanilla sweet cream (do not stir)"
    ],
    calories: "110 cal",
    caffeine: "185 mg"
  },
  {
    id: 10,
    name: "Iced Caramel Macchiato",
    category: "Cold Coffees",
    description: "We combine our rich, full-bodied espresso with vanilla-flavored syrup, milk and ice, then top it off with a caramel drizzle.",
    size: ["Tall", "Grande", "Venti"],
    ingredients: [
      "Vanilla Syrup",
      "2% Milk",
      "Ice",
      "Espresso",
      "Caramel Drizzle"
    ],
    recipe: [
      "Add vanilla syrup to cup",
      "Fill cup with ice",
      "Pour milk to about 1/4 inch from top",
      "Pull espresso shots",
      "Pour espresso over ice",
      "Top with caramel drizzle"
    ],
    calories: "250 cal",
    caffeine: "150 mg"
  },

  // Frappuccinos
  {
    id: 11,
    name: "Caramel Frappuccino",
    category: "Frappuccinos",
    description: "Buttery caramel syrup blended with coffee, milk and ice, then topped with a layer of dark caramel sauce and whipped cream.",
    size: ["Tall", "Grande", "Venti"],
    ingredients: [
      "Coffee Frappuccino Syrup",
      "Caramel Syrup",
      "2% Milk",
      "Ice",
      "Whipped Cream",
      "Caramel Drizzle"
    ],
    recipe: [
      "Add coffee frappuccino syrup to blender",
      "Add caramel syrup",
      "Add milk to the first line",
      "Fill with ice to the top line",
      "Blend until smooth",
      "Pour into cup",
      "Top with whipped cream and caramel drizzle"
    ],
    calories: "370 cal",
    caffeine: "100 mg"
  },
  {
    id: 12,
    name: "Mocha Frappuccino",
    category: "Frappuccinos",
    description: "Mocha sauce, Frappuccino roast coffee, milk and ice all come together for a mocha flavor that'll leave you wanting more.",
    size: ["Tall", "Grande", "Venti"],
    ingredients: [
      "Coffee Frappuccino Syrup",
      "Mocha Sauce",
      "2% Milk",
      "Ice",
      "Whipped Cream"
    ],
    recipe: [
      "Add coffee frappuccino syrup to blender",
      "Add mocha sauce",
      "Add milk to the first line",
      "Fill with ice to the top line",
      "Blend until smooth",
      "Pour into cup",
      "Top with whipped cream"
    ],
    calories: "370 cal",
    caffeine: "100 mg"
  },
  {
    id: 13,
    name: "Java Chip Frappuccino",
    category: "Frappuccinos",
    description: "We blend mocha sauce and Frappuccino chips with coffee, milk and ice, then top it off with whipped cream and a mocha drizzle.",
    size: ["Tall", "Grande", "Venti"],
    ingredients: [
      "Coffee Frappuccino Syrup",
      "Mocha Sauce",
      "Frappuccino Chips",
      "2% Milk",
      "Ice",
      "Whipped Cream",
      "Mocha Drizzle"
    ],
    recipe: [
      "Add coffee frappuccino syrup to blender",
      "Add mocha sauce",
      "Add frappuccino chips",
      "Add milk to the first line",
      "Fill with ice to the top line",
      "Blend until smooth",
      "Pour into cup",
      "Top with whipped cream and mocha drizzle"
    ],
    calories: "440 cal",
    caffeine: "105 mg"
  },
  {
    id: 14,
    name: "Vanilla Bean Crème Frappuccino",
    category: "Frappuccinos",
    description: "A smooth blend of vanilla bean, milk and ice topped with whipped cream.",
    size: ["Tall", "Grande", "Venti"],
    ingredients: [
      "Crème Frappuccino Syrup",
      "Vanilla Bean Powder",
      "2% Milk",
      "Ice",
      "Whipped Cream"
    ],
    recipe: [
      "Add crème frappuccino syrup to blender",
      "Add vanilla bean powder",
      "Add milk to the first line",
      "Fill with ice to the top line",
      "Blend until smooth",
      "Pour into cup",
      "Top with whipped cream"
    ],
    calories: "380 cal",
    caffeine: "0 mg"
  },

  // Teas
  {
    id: 15,
    name: "Chai Tea Latte",
    category: "Hot Teas",
    description: "Black tea infused with cinnamon, clove and other warming spices is combined with steamed milk and topped with foam.",
    size: ["Short", "Tall", "Grande", "Venti"],
    ingredients: [
      "Chai Tea Concentrate",
      "2% Milk",
      "Water"
    ],
    recipe: [
      "Add chai concentrate to cup",
      "Add hot water",
      "Steam milk to 150-155°F",
      "Pour steamed milk into cup",
      "Top with foam"
    ],
    calories: "240 cal",
    caffeine: "95 mg"
  },
  {
    id: 16,
    name: "Iced Matcha Tea Latte",
    category: "Cold Teas",
    description: "Smooth and creamy matcha sweetened just right and served with milk over ice.",
    size: ["Tall", "Grande", "Venti", "Trenta"],
    ingredients: [
      "Matcha Tea Blend",
      "Classic Syrup",
      "2% Milk",
      "Ice"
    ],
    recipe: [
      "Add matcha powder to shaker",
      "Add classic syrup",
      "Add small amount of milk",
      "Shake vigorously to dissolve matcha",
      "Fill cup with ice",
      "Pour matcha mixture over ice",
      "Top with remaining milk"
    ],
    calories: "200 cal",
    caffeine: "80 mg"
  },
  {
    id: 17,
    name: "Iced Peach Green Tea",
    category: "Cold Teas",
    description: "Premium green tea sweetened with peach flavored juice and shaken with ice.",
    size: ["Tall", "Grande", "Venti", "Trenta"],
    ingredients: [
      "Green Tea",
      "Peach Juice",
      "Ice",
      "Water"
    ],
    recipe: [
      "Fill shaker with ice to the top line",
      "Add green tea to the first line",
      "Add peach juice",
      "Add water to fill",
      "Shake well",
      "Pour into cup with fresh ice"
    ],
    calories: "60 cal",
    caffeine: "25 mg"
  },
  {
    id: 18,
    name: "Iced Passion Tango Tea",
    category: "Cold Teas",
    description: "A blend of hibiscus, lemongrass and apple hand-shaken with ice: a refreshingly vibrant tea.",
    size: ["Tall", "Grande", "Venti", "Trenta"],
    ingredients: [
      "Passion Tango Tea",
      "Ice",
      "Water"
    ],
    recipe: [
      "Fill shaker with ice to the top line",
      "Add passion tango tea concentrate",
      "Add water to fill",
      "Shake well",
      "Pour into cup with fresh ice"
    ],
    calories: "0 cal",
    caffeine: "0 mg"
  },

  // Refreshers
  {
    id: 19,
    name: "Strawberry Açaí Refresher",
    category: "Refreshers",
    description: "Sweet strawberry flavors accented by passion fruit and açaí notes, caffeinated with green coffee extract.",
    size: ["Tall", "Grande", "Venti", "Trenta"],
    ingredients: [
      "Strawberry Açaí Base",
      "Water",
      "Freeze-Dried Strawberries",
      "Ice"
    ],
    recipe: [
      "Fill cup with ice",
      "Add strawberry açaí base to the first line",
      "Add water to fill",
      "Add freeze-dried strawberries",
      "Stir well"
    ],
    calories: "90 cal",
    caffeine: "45 mg"
  },
  {
    id: 20,
    name: "Mango Dragonfruit Refresher",
    category: "Refreshers",
    description: "A tropical mango and dragonfruit beverage with a refreshing, fruity flavor.",
    size: ["Tall", "Grande", "Venti", "Trenta"],
    ingredients: [
      "Mango Dragonfruit Base",
      "Water",
      "Freeze-Dried Dragonfruit",
      "Ice"
    ],
    recipe: [
      "Fill cup with ice",
      "Add mango dragonfruit base to the first line",
      "Add water to fill",
      "Add freeze-dried dragonfruit pieces",
      "Stir well"
    ],
    calories: "90 cal",
    caffeine: "45 mg"
  },
  {
    id: 21,
    name: "Pink Drink",
    category: "Refreshers",
    description: "Strawberry Açaí Refresher with creamy coconutmilk, served over ice.",
    size: ["Tall", "Grande", "Venti", "Trenta"],
    ingredients: [
      "Strawberry Açaí Base",
      "Coconut Milk",
      "Freeze-Dried Strawberries",
      "Ice"
    ],
    recipe: [
      "Fill cup with ice",
      "Add strawberry açaí base to the first line",
      "Add coconut milk to fill",
      "Add freeze-dried strawberries",
      "Stir well"
    ],
    calories: "140 cal",
    caffeine: "45 mg"
  },

  // Hot Chocolate & More
  {
    id: 22,
    name: "Hot Chocolate",
    category: "Hot Drinks",
    description: "Steamed milk and mocha sauce topped with sweetened whipped cream and chocolate-flavored drizzle.",
    size: ["Short", "Tall", "Grande", "Venti"],
    ingredients: [
      "Mocha Sauce",
      "2% Milk",
      "Whipped Cream",
      "Mocha Drizzle"
    ],
    recipe: [
      "Add mocha sauce to cup",
      "Steam milk to 150-155°F",
      "Pour steamed milk over mocha sauce",
      "Stir to combine",
      "Top with whipped cream",
      "Add mocha drizzle"
    ],
    calories: "370 cal",
    caffeine: "25 mg"
  },
  {
    id: 23,
    name: "Caramel Apple Spice",
    category: "Hot Drinks",
    description: "Steamed apple juice complemented with cinnamon syrup and topped with whipped cream and caramel sauce drizzle.",
    size: ["Short", "Tall", "Grande", "Venti"],
    ingredients: [
      "Apple Juice",
      "Cinnamon Dolce Syrup",
      "Whipped Cream",
      "Caramel Drizzle"
    ],
    recipe: [
      "Add cinnamon dolce syrup to cup",
      "Steam apple juice to 150-155°F",
      "Pour steamed apple juice into cup",
      "Top with whipped cream",
      "Add caramel drizzle"
    ],
    calories: "380 cal",
    caffeine: "0 mg"
  },
  {
    id: 24,
    name: "Flat White",
    category: "Hot Coffees",
    description: "Bold ristretto shots of espresso get the perfect amount of steamed whole milk to create a not-too-strong, not-too-creamy, just-right flavor.",
    size: ["Short", "Tall", "Grande", "Venti"],
    ingredients: [
      "Ristretto Espresso Shots",
      "Whole Milk",
      "Microfoam"
    ],
    recipe: [
      "Pull ristretto espresso shots into cup",
      "Steam whole milk to create microfoam",
      "Pour steamed milk over espresso in circular motion",
      "Create latte art with microfoam"
    ],
    calories: "180 cal",
    caffeine: "195 mg"
  }
];

export const categories = [
  "All",
  "Hot Coffees",
  "Cold Coffees",
  "Frappuccinos",
  "Hot Teas",
  "Cold Teas",
  "Refreshers",
  "Hot Drinks"
];
