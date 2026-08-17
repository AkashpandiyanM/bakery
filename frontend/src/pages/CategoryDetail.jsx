import { useState } from 'react';
import { useParams, Link, Navigate, useNavigate } from 'react-router-dom';
import {
  FaSearch, FaStar, FaHeart, FaEye, FaShoppingBag, FaBolt, FaTimes, FaFilter, FaCheck,
  FaPlus, FaMinus, FaArrowLeft,
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { executeBuyNow } from '../utils/buyNowHelper';

export const categoryPagesMap = {
  'birthday-cakes': {
    title: 'Birthday Cakes 🎂',
    subtitle: 'Make every birthday celebration unforgettable with handcrafted colorful cakes.',
    heroImage: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=1200&q=80',
    type: 'weight',
    options: ['500g', '1kg', '2kg'],
    products: [
      {
        id: 'bd-1',
        name: 'Confetti Birthday Celebration Cake',
        price: 899,
        originalPrice: 1099,
        rating: 4.9,
        reviewsCount: 120,
        badge: 'Best Seller',
        stock: 12,
        description: 'Multi-layer vanilla cake topped with colorful sprinkles, candles, and white chocolate drizzle.',
        image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'bd-2',
        name: 'Strawberry Sprinkle Birthday Cake',
        price: 949,
        originalPrice: 1149,
        rating: 4.8,
        reviewsCount: 95,
        badge: 'Popular',
        stock: 8,
        description: 'Fresh strawberry puree sponge coated in strawberry frosting and rainbow birthday sprinkles.',
        image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'bd-3',
        name: 'Chocolate Candle Birthday Delight',
        price: 849,
        originalPrice: 999,
        rating: 4.9,
        reviewsCount: 110,
        badge: 'Chef Pick',
        stock: 15,
        description: 'Rich chocolate fudge cake decorated with chocolate stars and festive birthday candles.',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'bd-4',
        name: 'Rainbow Balloon Theme Birthday Cake',
        price: 1199,
        originalPrice: 1499,
        rating: 5.0,
        reviewsCount: 140,
        badge: 'New Arrival',
        stock: 6,
        description: 'Vibrant six-layer rainbow cake topped with handcrafted edible balloon toppers.',
        image: 'https://images.unsplash.com/photo-1557925923-cd4648e211a0?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'bd-5',
        name: 'Vanilla Caramel Sparkle Birthday Cake',
        price: 799,
        originalPrice: 899,
        rating: 4.7,
        reviewsCount: 75,
        badge: null,
        stock: 10,
        description: 'Bourbon vanilla cake with salted caramel drip and golden sugar pearls.',
        image: 'https://images.unsplash.com/photo-1563805042-7684f440af48?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'bd-6',
        name: 'Dark Fudge Birthday Blast',
        price: 999,
        originalPrice: 1199,
        rating: 4.8,
        reviewsCount: 88,
        badge: null,
        stock: 14,
        description: 'Dark Belgian chocolate ganache layers with crunchy praline bits.',
        image: 'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'bd-7',
        name: 'Berry Crown Birthday Drizzle',
        price: 899,
        originalPrice: 1049,
        rating: 4.8,
        reviewsCount: 82,
        badge: null,
        stock: 9,
        description: 'Topped with fresh blueberries, raspberries, and white chocolate shavings.',
        image: 'https://images.unsplash.com/photo-1505253213198-5abd0918832e?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'bd-8',
        name: 'Royal Macaron Birthday Cake',
        price: 1299,
        originalPrice: 1549,
        rating: 4.9,
        reviewsCount: 130,
        badge: 'Luxury',
        stock: 5,
        description: 'Covered with French almond macarons and edible gold leafing.',
        image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },

  'wedding-cakes': {
    title: 'Wedding Cakes 💍',
    subtitle: 'Luxury three-tier white, floral & lace artisan wedding cakes.',
    heroImage: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1200&q=80',
    type: 'weight',
    options: ['2kg', '3kg', '5kg'],
    products: [
      {
        id: 'wd-1',
        name: 'Three-Tier White Rose Wedding Cake',
        price: 3499,
        originalPrice: 3999,
        rating: 4.9,
        reviewsCount: 64,
        badge: 'Best Seller',
        stock: 5,
        description: 'Exquisite three-tiered fondant cake adorned with fresh white sugar roses.',
        image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'wd-2',
        name: 'Golden Floral Tiered Wedding Masterpiece',
        price: 4299,
        originalPrice: 4899,
        rating: 5.0,
        reviewsCount: 82,
        badge: 'Luxury',
        stock: 3,
        description: 'Hand-gilded 24k edible gold accents with sugar jasmine flowers.',
        image: 'https://images.unsplash.com/photo-1525957664553-bf8f5e3d2e86?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'wd-3',
        name: 'Vintage Lace Vanilla Bean Wedding Cake',
        price: 2999,
        originalPrice: 3499,
        rating: 4.8,
        reviewsCount: 50,
        badge: 'Classic',
        stock: 7,
        description: 'Soft Madagascar vanilla bean sponge textured with delicate sugar piping lace.',
        image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'wd-4',
        name: 'Elegant Pearl White Chiffon Wedding Cake',
        price: 3799,
        originalPrice: 4299,
        rating: 4.9,
        reviewsCount: 71,
        badge: null,
        stock: 4,
        description: 'Pearl sugar bead trims with Swiss meringue buttercream layers.',
        image: 'https://images.unsplash.com/photo-1523475496153-3d6ccf7d3a13?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'wd-5',
        name: 'Botanical Eucalyptus Wedding Tower',
        price: 3999,
        originalPrice: 4499,
        rating: 4.9,
        reviewsCount: 58,
        badge: 'Modern',
        stock: 4,
        description: 'Naked wedding cake style garnished with organic berries and eucalyptus sprigs.',
        image: 'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'wd-6',
        name: 'Berry Cascading Tiered Wedding Cake',
        price: 3299,
        originalPrice: 3799,
        rating: 4.8,
        reviewsCount: 45,
        badge: null,
        stock: 6,
        description: 'Fresh blackberry and raspberry waterfall cascading down four tiers.',
        image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'wd-7',
        name: 'Cream & Gold Luxury Celebration Cake',
        price: 4499,
        originalPrice: 4999,
        rating: 5.0,
        reviewsCount: 90,
        badge: 'Grand',
        stock: 2,
        description: 'Five tier grand ballroom cake designed for grand wedding receptions.',
        image: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'wd-8',
        name: 'Romantic Orchid Blossom Wedding Cake',
        price: 3899,
        originalPrice: 4399,
        rating: 4.9,
        reviewsCount: 60,
        badge: null,
        stock: 5,
        description: 'Handcrafted sugar orchids blooming across pristine white fondant tiers.',
        image: 'https://images.unsplash.com/photo-1542826438-bd32f43d6265?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },

  'anniversary-cakes': {
    title: 'Anniversary Cakes ❤️',
    subtitle: 'Celebrate eternal love with romantic heart-shaped and red velvet creations.',
    heroImage: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=1200&q=80',
    type: 'weight',
    options: ['500g', '1kg', '2kg'],
    products: [
      {
        id: 'an-1',
        name: 'Heart-Shaped Velvet Anniversary Cake',
        price: 1099,
        originalPrice: 1299,
        rating: 4.9,
        reviewsCount: 110,
        badge: 'Best Seller',
        stock: 10,
        description: 'Signature heart silhouette with crimson cocoa sponge and cream cheese frosting.',
        image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'an-2',
        name: 'Rose Petal Chocolate Heart Cake',
        price: 1199,
        originalPrice: 1399,
        rating: 4.9,
        reviewsCount: 94,
        badge: 'Popular',
        stock: 8,
        description: 'Dark Belgian chocolate heart topped with organic edible red rose petals.',
        image: 'https://images.unsplash.com/photo-1549575810-b99787fb87b9?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'an-3',
        name: 'Crimson Berry Anniversary Delight',
        price: 1299,
        originalPrice: 1499,
        rating: 4.8,
        reviewsCount: 78,
        badge: 'Premium',
        stock: 12,
        description: 'Layers of fresh strawberries and white chocolate cream topped with sugar hearts.',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'an-4',
        name: 'Golden Love Truffle Cake',
        price: 1149,
        originalPrice: 1349,
        rating: 4.9,
        reviewsCount: 85,
        badge: null,
        stock: 7,
        description: 'Glossy chocolate mirror glaze with gold dusted anniversary topper.',
        image: 'https://images.unsplash.com/photo-1563805042-7684f440af48?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'an-5',
        name: 'Forever Yours Strawberry Drizzle Cake',
        price: 1049,
        originalPrice: 1199,
        rating: 4.7,
        reviewsCount: 62,
        badge: null,
        stock: 14,
        description: 'Light vanilla sponge with sweet strawberry compote layers.',
        image: 'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'an-6',
        name: 'Pink Champagne Floral Anniversary Cake',
        price: 1399,
        originalPrice: 1599,
        rating: 5.0,
        reviewsCount: 105,
        badge: 'Luxury',
        stock: 5,
        description: 'Infused with pink champagne syrup and decorated with fondant blossoms.',
        image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'an-7',
        name: 'Silver Jubilee Cream Cheese Cake',
        price: 1499,
        originalPrice: 1699,
        rating: 4.9,
        reviewsCount: 72,
        badge: null,
        stock: 6,
        description: 'Designed for 25th wedding silver anniversary milestones.',
        image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'an-8',
        name: 'Romantic Chocolate Fudge Twin Heart Cake',
        price: 1249,
        originalPrice: 1449,
        rating: 4.8,
        reviewsCount: 80,
        badge: null,
        stock: 9,
        description: 'Double intertwined heart cake with dark chocolate ganache.',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },

  'eggless-cakes': {
    title: 'Eggless Cakes 🥚',
    subtitle: '100% Pure Veg soft, moist, and delicious eggless cakes.',
    heroImage: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=1200&q=80',
    type: 'weight',
    options: ['500g', '1kg', '2kg'],
    products: [
      {
        id: 'eg-1',
        name: 'Eggless Chocolate Truffle Glaze Cake',
        price: 849,
        originalPrice: 999,
        rating: 4.9,
        reviewsCount: 135,
        badge: '100% Pure Veg',
        stock: 15,
        description: 'Moist eggless chocolate sponge layered with smooth dark chocolate ganache.',
        image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'eg-2',
        name: 'Eggless Fresh Mango Cream Cake',
        price: 899,
        originalPrice: 1049,
        rating: 4.8,
        reviewsCount: 92,
        badge: 'Seasonal',
        stock: 10,
        description: 'Made with Alphonso mango pulp and light dairy cream.',
        image: 'https://images.unsplash.com/photo-1517638851339-4aa15bc34767?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'eg-3',
        name: 'Eggless Black Forest Special',
        price: 849,
        originalPrice: 999,
        rating: 4.8,
        reviewsCount: 100,
        badge: 'Popular',
        stock: 12,
        description: 'Soft eggless cocoa base filled with dark cherries and whipped cream.',
        image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'eg-4',
        name: 'Eggless Vanilla Berry Crunch',
        price: 749,
        originalPrice: 899,
        rating: 4.7,
        reviewsCount: 74,
        badge: null,
        stock: 16,
        description: 'Eggless vanilla sponge topped with mixed berry compote.',
        image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'eg-5',
        name: 'Eggless Butterscotch Delight',
        price: 799,
        originalPrice: 899,
        rating: 4.8,
        reviewsCount: 88,
        badge: null,
        stock: 11,
        description: 'Crispy butterscotch praline with rich eggless caramel sponge.',
        image: 'https://images.unsplash.com/photo-1563805042-7684f440af48?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'eg-6',
        name: 'Eggless Pineapple Supreme',
        price: 699,
        originalPrice: 799,
        rating: 4.7,
        reviewsCount: 80,
        badge: null,
        stock: 18,
        description: 'Juicy pineapple bits layered inside soft eggless vanilla cake.',
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'eg-7',
        name: 'Eggless Red Velvet Cloud',
        price: 949,
        originalPrice: 1099,
        rating: 4.9,
        reviewsCount: 115,
        badge: null,
        stock: 8,
        description: 'Pure veg red velvet sponge with velvety cream cheese layers.',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'eg-8',
        name: 'Eggless Oreo Fudge Cake',
        price: 899,
        originalPrice: 1049,
        rating: 4.8,
        reviewsCount: 95,
        badge: null,
        stock: 9,
        description: 'Crushed Oreo cookies folded into eggless chocolate cream.',
        image: 'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },

  'chocolate-cakes': {
    title: 'Chocolate Cakes 🍫',
    subtitle: 'Loaded with dark Belgian chocolate, fudge, and rich ganache.',
    heroImage: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80',
    type: 'weight',
    options: ['500g', '1kg', '2kg'],
    products: [
      {
        id: 'ch-1',
        name: 'Belgian Dark Chocolate Truffle Cake',
        price: 999,
        originalPrice: 1199,
        rating: 4.9,
        reviewsCount: 160,
        badge: 'Best Seller',
        stock: 14,
        description: '70% dark Belgian chocolate truffle with silky cocoa glaze.',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'ch-2',
        name: 'Choco Lava Fudge Overload Cake',
        price: 949,
        originalPrice: 1099,
        rating: 4.8,
        reviewsCount: 110,
        badge: 'Popular',
        stock: 10,
        description: 'Warm oozing lava fudge center inside a rich chocolate sponge.',
        image: 'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'ch-3',
        name: 'Ferrero Rocher Hazelnut Chocolate Cake',
        price: 1299,
        originalPrice: 1499,
        rating: 5.0,
        reviewsCount: 180,
        badge: 'Premium',
        stock: 7,
        description: 'Topped with whole Ferrero Rocher chocolates and roasted hazelnut praline.',
        image: 'https://images.unsplash.com/photo-1603046891265-96e9c797a93a?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'ch-4',
        name: 'Chocolate KitKat Crunch Cake',
        price: 1199,
        originalPrice: 1399,
        rating: 4.9,
        reviewsCount: 125,
        badge: 'New Arrival',
        stock: 9,
        description: 'Circled with crispy KitKat bars and topped with M&M chocolates.',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'ch-5',
        name: 'Triple Chocolate Mousse Cake',
        price: 1099,
        originalPrice: 1299,
        rating: 4.8,
        reviewsCount: 95,
        badge: null,
        stock: 12,
        description: 'Dark, milk, and white chocolate mousse layers on a brownie crust.',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'ch-6',
        name: 'Chocolate Walnut Fudge Cake',
        price: 899,
        originalPrice: 999,
        rating: 4.7,
        reviewsCount: 82,
        badge: null,
        stock: 15,
        description: 'Crunchy California walnuts roasted and embedded in chocolate fudge.',
        image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'ch-7',
        name: 'Dutch Chocolate Truffle Supreme',
        price: 1049,
        originalPrice: 1199,
        rating: 4.8,
        reviewsCount: 90,
        badge: null,
        stock: 11,
        description: 'Dutch processed cocoa sponge layered with chocolate butter cream.',
        image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'ch-8',
        name: 'Choco Almond Crunch Cake',
        price: 999,
        originalPrice: 1149,
        rating: 4.8,
        reviewsCount: 78,
        badge: null,
        stock: 13,
        description: 'Sliced toasted almonds coated in chocolate syrup on rich chocolate cake.',
        image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },

  cupcakes: {
    title: 'Cupcakes 🧁',
    subtitle: 'Sweet bite-sized colorful cupcakes with whipped cream frosting.',
    heroImage: 'https://images.unsplash.com/photo-1551024709-8f23befc6afa?auto=format&fit=crop&w=1200&q=80',
    type: 'pack',
    options: ['Box of 6', 'Box of 12'],
    products: [
      {
        id: 'cp-1',
        name: 'Assorted Berry Sprinkles Cupcake Set',
        price: 499,
        originalPrice: 599,
        rating: 4.9,
        reviewsCount: 130,
        badge: 'Best Seller',
        stock: 20,
        description: 'Fluffy vanilla cupcakes topped with berry buttercream and rainbow sprinkles.',
        image: 'https://images.unsplash.com/photo-1551024709-8f23befc6afa?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'cp-2',
        name: 'Red Velvet Cream Cheese Cupcakes',
        price: 549,
        originalPrice: 649,
        rating: 4.9,
        reviewsCount: 115,
        badge: 'Popular',
        stock: 18,
        description: 'Decadent red velvet cupcakes with swirl cream cheese icing.',
        image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'cp-3',
        name: 'Chocolate Ganache Fudge Cupcakes',
        price: 529,
        originalPrice: 599,
        rating: 4.8,
        reviewsCount: 98,
        badge: 'Chef Pick',
        stock: 15,
        description: 'Rich dark chocolate cake filled with fudge lava and ganache top.',
        image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'cp-4',
        name: 'Vanilla Bean Swirl Cupcakes',
        price: 449,
        originalPrice: 499,
        rating: 4.7,
        reviewsCount: 85,
        badge: null,
        stock: 22,
        description: 'Made with real Bourbon Madagascar vanilla beans.',
        image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'cp-5',
        name: 'Salted Caramel Drizzle Cupcakes',
        price: 579,
        originalPrice: 649,
        rating: 4.8,
        reviewsCount: 90,
        badge: null,
        stock: 14,
        description: 'Caramel infused buttercream with a drizzle of house caramel sauce.',
        image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'cp-6',
        name: 'Rainbow Pastel Birthday Cupcakes',
        price: 599,
        originalPrice: 699,
        rating: 5.0,
        reviewsCount: 140,
        badge: 'Party Fav',
        stock: 12,
        description: 'Vibrant multi-color swirls perfect for party dessert tables.',
        image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'cp-7',
        name: 'Lemon Blueberry Cloud Cupcakes',
        price: 499,
        originalPrice: 549,
        rating: 4.8,
        reviewsCount: 76,
        badge: null,
        stock: 16,
        description: 'Tangy fresh lemon curd filled cupcake with blueberry topping.',
        image: 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'cp-8',
        name: 'Cookies & Cream Oreo Cupcakes',
        price: 549,
        originalPrice: 629,
        rating: 4.9,
        reviewsCount: 102,
        badge: null,
        stock: 19,
        description: 'Topped with a whole mini Oreo cookie and cookies-cream icing.',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },

  'french-pastries': {
    title: 'French Pastries 🥐',
    subtitle: 'Freshly baked golden butter croissants, éclairs, macarons, and fruit tarts.',
    heroImage: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80',
    type: 'pack',
    options: ['Single', 'Box of 4', 'Box of 8'],
    products: [
      {
        id: 'fp-1',
        name: 'Butter Croissants & Pain au Chocolat Box',
        price: 399,
        originalPrice: 449,
        rating: 4.9,
        reviewsCount: 150,
        badge: 'Authentic',
        stock: 25,
        description: 'Flaky 81-layer French butter croissants freshly baked every morning.',
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'fp-2',
        name: 'French Chocolate Éclair Selection',
        price: 449,
        originalPrice: 499,
        rating: 4.8,
        reviewsCount: 112,
        badge: 'Popular',
        stock: 20,
        description: 'Crisp choux pastry shell filled with vanilla pastry cream and chocolate glaze.',
        image: 'https://images.unsplash.com/photo-1512058564366-c9e7ba1862e7?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'fp-3',
        name: 'Parisian Almond Raspberry Macaron Box',
        price: 699,
        originalPrice: 799,
        rating: 5.0,
        reviewsCount: 175,
        badge: 'Paris Special',
        stock: 15,
        description: 'Delicate almond meringue shells filled with raspberry ganache.',
        image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'fp-4',
        name: 'Fresh Fruit Mille-Feuille Tart',
        price: 499,
        originalPrice: 549,
        rating: 4.8,
        reviewsCount: 95,
        badge: null,
        stock: 18,
        description: 'Puff pastry layers filled with crème pâtissière and fresh kiwi, berries.',
        image: 'https://images.unsplash.com/photo-1544511916-0148ccdeb877?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'fp-5',
        name: 'Pistachio Cream Cannoli Pastry',
        price: 429,
        originalPrice: 479,
        rating: 4.7,
        reviewsCount: 80,
        badge: null,
        stock: 14,
        description: 'Crispy fried dough shell filled with sweet ricotta and crushed Sicilian pistachios.',
        image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'fp-6',
        name: 'Classic Opera Cake Slice',
        price: 379,
        originalPrice: 429,
        rating: 4.8,
        reviewsCount: 88,
        badge: null,
        stock: 22,
        description: 'Almond sponge cake layers soaked in coffee syrup with chocolate ganache.',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'fp-7',
        name: 'Salted Caramel Choux Pastry',
        price: 399,
        originalPrice: 449,
        rating: 4.8,
        reviewsCount: 92,
        badge: null,
        stock: 16,
        description: 'Light choux puff filled with salted butter caramel cream.',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'fp-8',
        name: 'Strawberry Custard Danish Pastry',
        price: 419,
        originalPrice: 469,
        rating: 4.7,
        reviewsCount: 70,
        badge: null,
        stock: 19,
        description: 'Flaky Danish pastry wheel centered with vanilla custard and fresh strawberry.',
        image: 'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },

  'gourmet-pizzas': {
    title: 'Gourmet Pizzas 🍕',
    subtitle: 'Freshly baked artisan pizzas made with premium ingredients.',
    heroImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
    type: 'size',
    options: ['Small (8")', 'Medium (10")', 'Large (12")'],
    products: [
      {
        id: 'pz-1',
        name: 'Margherita Pizza',
        price: 399,
        originalPrice: 499,
        rating: 4.9,
        reviewsCount: 180,
        badge: 'Classic Best Seller',
        stock: 30,
        description: 'Classic Margherita Pizza with fresh mozzarella, tomato sauce, and aromatic basil leaves.',
        image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'pz-2',
        name: 'Cheese Burst Pizza',
        price: 499,
        originalPrice: 599,
        rating: 5.0,
        reviewsCount: 210,
        badge: 'Cheese Burst',
        stock: 25,
        description: 'Cheese Burst Pizza with double crust stuffed with molten liquid cheddar cheese.',
        image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'pz-3',
        name: 'Veg Supreme Pizza',
        price: 549,
        originalPrice: 649,
        rating: 4.8,
        reviewsCount: 140,
        badge: 'Loaded Veggies',
        stock: 20,
        description: 'Veg Supreme Pizza loaded with crisp bell peppers, black olives, red onions, and melted mozzarella.',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'pz-4',
        name: 'Farmhouse Pizza',
        price: 599,
        originalPrice: 699,
        rating: 4.8,
        reviewsCount: 125,
        badge: 'Popular',
        stock: 18,
        description: 'Farmhouse Pizza topped with fresh forest mushrooms, onions, crisp capsicum, and juicy tomatoes.',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'pz-5',
        name: 'Mexican Green Wave',
        price: 649,
        originalPrice: 749,
        rating: 4.9,
        reviewsCount: 160,
        badge: 'Spicy Delight',
        stock: 22,
        description: 'Loaded with sweet corn, sliced jalapeños, red onions, bell peppers, and melted cheese.',
        image: 'https://images.unsplash.com/photo-1548365328-8f8c8f298d81?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'pz-6',
        name: 'Spicy Paneer Pizza',
        price: 699,
        originalPrice: 799,
        rating: 4.9,
        reviewsCount: 175,
        badge: 'Desi Special',
        stock: 16,
        description: 'Paneer Pizza with tandoori spicy paneer cubes, red paprika, capsicum, and mint mayo.',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'pz-7',
        name: 'Mediterranean Pizza',
        price: 749,
        originalPrice: 849,
        rating: 4.8,
        reviewsCount: 110,
        badge: 'Exotic',
        stock: 15,
        description: 'Topped with black olives, crumbled feta cheese, sundried tomatoes, and fresh oregano.',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'pz-8',
        name: 'Chef\'s Special Gourmet Pizza',
        price: 899,
        originalPrice: 999,
        rating: 5.0,
        reviewsCount: 195,
        badge: 'Chef\'s Special',
        stock: 12,
        description: 'Premium gourmet pizza with mixed exotic vegetables, artisan toppings, and truffle glaze.',
        image: 'https://images.unsplash.com/photo-1548946526-f69e2424cf45?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },

};

const CategoryDetail = () => {
  const navigate = useNavigate();
  const { addToCart, isAuthenticated } = useAuth();
  const { slug } = useParams();
  if (slug === 'birthday-cakes') {
    return <Navigate to="/birthday-cakes" replace />;
  }
  if (slug === 'wedding-cakes') {
    return <Navigate to="/wedding-cakes" replace />;
  }
  if (slug === 'anniversary-cakes') {
    return <Navigate to="/anniversary-cakes" replace />;
  }
  if (slug === 'eggless-cakes') {
    return <Navigate to="/eggless-cakes" replace />;
  }
  if (slug === 'chocolate-cakes') {
    return <Navigate to="/chocolate-cakes" replace />;
  }
  if (slug === 'cupcakes') {
    return <Navigate to="/cupcakes" replace />;
  }
  if (slug === 'french-pastries') {
    return <Navigate to="/french-pastries" replace />;
  }
  const categoryData = categoryPagesMap[slug] || categoryPagesMap['french-pastries'];

  const [selectedRating, setSelectedRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [sortBy, setSortBy] = useState('popularity');
  const [visibleCount, setVisibleCount] = useState(8);

  const [selectedOptions, setSelectedOptions] = useState({});
  const [quantities, setQuantities] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const toggleWishlist = (id, name) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
      showToast(`Removed "${name}" from Wishlist`);
    } else {
      setWishlist([...wishlist, id]);
      showToast(`Added "${name}" to Wishlist ❤️`);
    }
  };

  const handleOptionChange = (productId, option) => {
    setSelectedOptions((prev) => ({ ...prev, [productId]: option }));
  };

  const handleQuantityChange = (productId, delta) => {
    setQuantities((prev) => {
      const current = prev[productId] || 1;
      const updated = Math.max(1, current + delta);
      return { ...prev, [productId]: updated };
    });
  };

  const filteredProducts = categoryData.products
    .filter((p) => {
      const matchesPrice = p.price <= maxPrice;
      const matchesRating = selectedRating === 0 || p.rating >= selectedRating;
      return matchesPrice && matchesRating;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.reviewsCount - a.reviewsCount;
    });

  return (
    <div className="space-y-10 py-2">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-bakery px-6 py-3.5 text-sm font-bold text-cream shadow-2xl backdrop-blur-md animate-bounce dark:bg-amber-600">
          <FaCheck className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Back Button */}
      <div>
        <Link
          to="/categories"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cocoa transition hover:text-bakery dark:text-amber-300 dark:hover:text-cream"
        >
          <FaArrowLeft /> Back to All Categories
        </Link>
      </div>

      {/* Full-width Category Hero Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-black text-white shadow-2xl min-h-[300px] flex items-center">
        <img
          src={categoryData.heroImage}
          alt={categoryData.title}
          className="absolute inset-0 h-full w-full object-cover opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />

        <div className="relative z-10 p-8 sm:p-12 max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-cream backdrop-blur-md border border-white/20">
            Handcrafted Category
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-white">
            {categoryData.title}
          </h1>
          <p className="text-base leading-7 text-cream/90 font-light">
            {categoryData.subtitle}
          </p>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="rounded-[2rem] border border-bakery/10 bg-white p-6 shadow-soft dark:bg-[#1d1915] dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
            <FaFilter className="text-cocoa" /> Max Price:
            <input
              type="range"
              min="300"
              max="5000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-cocoa cursor-pointer w-28"
            />
            <span className="font-mono text-cocoa dark:text-amber-300">≤ ₹{maxPrice}</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-bakery dark:text-cream">
            <span>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-bakery/15 bg-cream/70 px-4 py-2 text-xs font-bold text-bakery outline-none dark:bg-[#251f1a] dark:text-cream dark:border-white/15 cursor-pointer"
            >
              <option value="popularity">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid: Desktop 4 / Tablet 2 / Mobile 1 */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-bakery/20 bg-white p-12 text-center dark:bg-[#1d1915]">
          <p className="text-lg font-bold text-bakery dark:text-cream">No products found matching filters!</p>
          <button
            onClick={() => {
              setMaxPrice(5000);
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-bakery px-6 py-2 text-xs font-bold text-cream"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.slice(0, visibleCount).map((product) => {
            const currentOption = selectedOptions[product.id] || categoryData.options[0];
            const currentQty = quantities[product.id] || 1;
            const isWishlisted = wishlist.includes(product.id);

            return (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-bakery/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-[#1d1915] dark:border-white/10"
              >
                <div>
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                    {product.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-bakery/90 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-cream shadow-md backdrop-blur-md dark:bg-amber-600">
                        {product.badge}
                      </span>
                    )}

                    <div className="absolute left-3 bottom-3 flex flex-wrap gap-1">
                      <span className="rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-md backdrop-blur-sm">
                        🌱 100% Veg
                      </span>
                      <span className="rounded-full bg-orange-600/90 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-md backdrop-blur-sm">
                        🔥 Oven Fresh
                      </span>
                    </div>


                    <div className="absolute right-3 bottom-3 flex flex-col gap-2 transition-all duration-300">
                      <button
                        onClick={() => toggleWishlist(product.id, product.name)}
                        className={`rounded-full p-2.5 shadow-lg backdrop-blur-md transition ${
                          isWishlisted ? 'bg-rose-600 text-white' : 'bg-white/90 text-bakery hover:bg-white'
                        }`}
                        title="Wishlist"
                      >
                        <FaHeart className="text-xs" />
                      </button>
                      <button
                        onClick={() => setQuickViewProduct(product)}
                        className="rounded-full bg-white/90 p-2.5 text-bakery shadow-lg backdrop-blur-md transition hover:bg-white dark:bg-[#2c2018] dark:text-cream"
                        title="Quick View"
                      >
                        <FaEye className="text-xs" />
                      </button>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-bakery dark:text-cream group-hover:text-cocoa transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                        <FaStar />
                        <span>{product.rating}</span>
                      </div>
                    </div>

                    <p className="text-xs leading-5 text-bakery/75 dark:text-slate-300 line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex items-baseline justify-between pt-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-extrabold text-cocoa dark:text-amber-300">
                          ₹{product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-bakery/50 line-through dark:text-slate-400">
                            ₹{product.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        In Stock ({product.stock})
                      </span>
                    </div>

                    {/* Weight or Size Option Pills */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Select {categoryData.type === 'size' ? 'Size' : categoryData.type === 'pack' ? 'Pack' : 'Weight'}:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {categoryData.options.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => handleOptionChange(product.id, opt)}
                            className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                              currentOption === opt
                                ? 'bg-bakery text-cream dark:bg-amber-600'
                                : 'bg-cream/60 text-bakery/80 hover:bg-bakery/10 dark:bg-[#2b2018] dark:text-cream/80'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa dark:text-amber-300">
                        Qty:
                      </span>
                      <div className="flex items-center rounded-full border border-bakery/15 bg-cream/50 p-1 dark:bg-[#2b2018]">
                        <button
                          onClick={() => handleQuantityChange(product.id, -1)}
                          className="rounded-full p-1.5 text-bakery hover:bg-white dark:text-cream"
                        >
                          <FaMinus className="text-[9px]" />
                        </button>
                        <span className="px-3 text-xs font-bold text-bakery dark:text-cream">
                          {currentQty}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(product.id, 1)}
                          className="rounded-full p-1.5 text-bakery hover:bg-white dark:text-cream"
                        >
                          <FaPlus className="text-[9px]" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 grid grid-cols-2 gap-2 mt-3">
                  <button
                    onClick={() => {
                      const currentOption = selectedOptions[product.id] || categoryData.options?.[0] || 'Standard';
                      const currentQty = quantities[product.id] || 1;
                      addToCart(
                        {
                          _id: product.id || product._id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                          size: currentOption,
                          category: categoryData.title,
                        },
                        currentQty
                      );
                      showToast(`Added ${currentQty} x ${product.name} (${currentOption}) to Cart! 🛒`);
                    }}
                    className="rounded-full border border-bakery/20 bg-white py-2.5 text-xs font-bold text-bakery transition hover:bg-cream dark:bg-[#251f1a] dark:text-cream dark:hover:bg-cream/20"
                  >
                    <FaShoppingBag className="inline mr-1 text-[10px]" /> Cart
                  </button>
                  <button
                    onClick={() => {
                      const currentOption = selectedOptions[product.id] || categoryData.options?.[0] || 'Standard';
                      const currentQty = quantities[product.id] || 1;
                      addToCart(
                        {
                          _id: product.id || product._id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                          size: currentOption,
                          category: categoryData.title,
                        },
                        currentQty
                      );
                      executeBuyNow(product, navigate, isAuthenticated, {
                        size: currentOption,
                        quantity: currentQty,
                        price: product.price,
                        category: categoryData.title,
                      });
                    }}
                    className="rounded-full bg-bakery py-2.5 text-xs font-bold text-cream text-center transition hover:bg-cocoa shadow-md dark:bg-amber-600 dark:hover:bg-amber-500"
                  >
                    <FaBolt className="inline mr-1 text-[10px]" /> Buy Now
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-[#1f1a16] border border-bakery/10 dark:border-white/10 md:p-8">
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute right-5 top-5 z-10 rounded-full bg-black/10 p-2 text-bakery transition hover:bg-black/20 dark:bg-white/10 dark:text-cream"
            >
              <FaTimes />
            </button>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="relative h-64 md:h-full overflow-hidden rounded-2xl">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-bakery dark:text-cream">
                    {quickViewProduct.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-amber-500 font-bold">
                    <FaStar />
                    <span>{quickViewProduct.rating} ({quickViewProduct.reviewsCount} reviews)</span>
                  </div>
                  <p className="text-xs leading-6 text-bakery/75 dark:text-slate-300">
                    {quickViewProduct.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-cocoa dark:text-amber-300">
                      ₹{quickViewProduct.price}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      const currentOption = selectedOptions[quickViewProduct.id] || categoryData.options?.[0] || 'Standard';
                      const currentQty = quantities[quickViewProduct.id] || 1;
                      addToCart(
                        {
                          _id: quickViewProduct.id || quickViewProduct._id,
                          name: quickViewProduct.name,
                          price: quickViewProduct.price,
                          image: quickViewProduct.image,
                          size: currentOption,
                          category: categoryData.title,
                        },
                        currentQty
                      );
                      showToast(`Added ${quickViewProduct.name} to Cart! 🛒`);
                      setQuickViewProduct(null);
                    }}
                    className="w-full rounded-full bg-bakery py-3 text-xs font-bold uppercase tracking-wider text-cream transition hover:bg-cocoa shadow-lg dark:bg-amber-600"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryDetail;
