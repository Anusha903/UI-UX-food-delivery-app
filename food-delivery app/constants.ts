import { Restaurant } from './types';

export const APP_NAME = "Yum!";

export const IMAGES = {
  onboarding: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTuRPRC016qvy6EzHT5Dy994h-RlSwYSE6yjbNHLA-VSZzfrm2dAadZLk-nIvbWby89ghsi3WcZOYSnjjEbWVhOuUiiTaB0xqI29uVfDsw7eght1272LqfC689lNQ9RvUS6hmqtxilS-uR7DSJlKrS9bNZKZ8fdgBtLLIC_kzeG_RMbRKgKH-yoxEUvUhBi6shaCeHWQubM-54hs54dAv0xaQyDOJSN0Hy4q7JbBRJixMBzdxkPKuMXQfonVxb8yn98rW8uAaAXG4",
  map: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Google_Maps_Logo_2020.svg/2275px-Google_Maps_Logo_2020.svg.png", 
  courier: "https://lh3.googleusercontent.com/aida-public/AB6AXuCPDnsMwP8qDiU_ECuIHaTEfpabyT4dUrTXXwkAhb1kKbgrvPY4BXVgixptY4UPE04e4OY7gqJZnz1N5QE92zBQqXIRzxUMAigkQFL0z3RyBrfdBy1PGXy52qLd-Yyk-5WrGc8T8wz6E80ZkNuqWZNRHH6vIpE19wGvYFxqFuYHnRYGRgX3UbUgnj2qLvD-lfUm3BjDF2svEeB-0P9aHCxqEcIj5ih_UJ9A_mEOL8a_CxW1LHyghgcfThn8Y4bsRpJDlz3R-FY5ys0"
};

export const RESTAURANTS: Restaurant[] = [
  {
    id: "r1",
    name: "Gourmet Italian Bistro",
    category: "Italian",
    rating: 4.8,
    deliveryTime: "25-35 min",
    isExclusive: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXWbU9ARMbCRbsfDNCPmG-wAXIbcgyaMxJ-dTu9kZ4W4ySIWgBlHWNWV7VDNVWUsdW2j1bcfGgxm8LbmFA06LZ0p7BzVoA5YNIpfRdNH8RxzzG9BKamuY9HwrY2OTbd9SCOJE0vShKE68o-EO4yPBSUTO_QntpOO-mKRuLh49wKrEzY83NMaPMc7F8S2YcS9HAGMYxEUF-_Q8tSzk6bo6puBkuB7hFJn6V34w-H_UGMi3LMhhrX1XBSaDtNmOO9mXdQj-Y75_NWQ8",
    menu: [
      {
        id: "m1",
        name: "Bruschetta",
        description: "Grilled bread topped with fresh tomatoes, garlic, and basil.",
        price: 8.99,
        categoryId: "Appetizers",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUO4wQ8TBCz1rDwXGMGDiAqn9DFEIJkK2NkNcka7Wp_SLUqNvAmsPIaXmNUrgyMKu8NNv7SCgbYoSmLAJ_fzf2vF6SWhueJXY1yFzHmSu9nLfZVFlEIfa14QWKTzj8XCu7QvGXN4Oa5bV2-0h3b1_f5q2iukohnDgrkg8soDRR5aCLtg79n_aRrxBOEGVzSjzrMyVYWmEgof44vfCkqXQGU_HNU6IpFvWbvPu5Jnu-wfsRA5hccBYrJ33MyaX-KqJF7Iat7jsiU7E"
      },
      {
        id: "m2",
        name: "Garlic Bread",
        description: "Toasted bread with a savory garlic butter spread.",
        price: 6.50,
        categoryId: "Appetizers",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-hbgJhPh2I15YFQdwqEGkXwA31Qf-ZXPhSA3rsKLE6WwjXmu7QNyzImcfIMD1yIVkVXBhn3-ZWRnFTVk5lcr-VoHaVw3DKN6dKWyiMTTMLPJEPYjxk3hdLMZxlpblvrHQ_dC9BszuwAJ_hvUJ8ZAZ--sULu9h-m-Lcr-mHa86JdKcqF1UVHnGsyH_PH2DbaM0mTC3TJFocyy7RNTB4TrwMYketQA85vU8y1lm0cVi2ogH0G_-UhSippr6Or89GZ4z6KT8NXLlWmE"
      },
      {
        id: "m3",
        name: "Spaghetti Bolognese",
        description: "Classic Italian pasta with a rich meat and tomato sauce.",
        price: 15.99,
        categoryId: "Main Courses",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfXyKJwh8Lh4KNG1d9ZaKo1jKBTESiaufcc_7wPI8TKo8Muk6VB86-6ax8dyJfx9Ax3cgqWcC04-CxdiVm03bP1L4PtVrwf_LBjE7qEnvKbBsv-xCGAr9D3I3A5mSN9CnAYaTdaq7vdE7C-URQ6fdr-Bwe-x2jCiMmvtZaYBFE9ub2NFp8XdbJHkAy9FU7iHTtKYLjb6EiGF2CTBqqmaD3_f5TsCuuICdfnAtoaIS8pMmtF76Y8tbmVULnFnzplX32lAMCqDmp2Yo"
      },
      {
        id: "m4",
        name: "Grilled Salmon",
        description: "Served with roasted asparagus and a lemon wedge.",
        price: 22.50,
        categoryId: "Main Courses",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6QRnGiA-MSYWkriAmnKguqY5nXBcG9xtPxdNcTFWBwKeAheYlRXLYrl7tFGWVjexMzy5yN35Kxgrmng5z_yfvVKgdXk_otT6Bh4HpVOAHit3JL-c9F33xREL9qufYgvk3KB9ywbpqUdIV-rJzInOhSNZO62xSwACNXY3hY3nxXzz3JbNSKQhVnnxNbiKyfzsv1xWhtwSt1bcd45nH65TqpViaI7wHr20_wEh2s1HQEdcox5QxKgXFgwcoehqsuixw44ZpNjHPPUo"
      }
    ]
  },
  {
    id: "r2",
    name: "Speedy Sushi",
    category: "Sushi",
    rating: 4.5,
    deliveryTime: "20-30 min",
    isNew: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA97aGUVlYKuu42G2UJjT2fqJGhjn6lBXmJtxT9edhUWiOATDZ_JHF1DKFEAbDp0_YXfE2eEZDqdHzdRBi7EL1VtJa1L3ejc5DCJwLH6UUPpjlXPBZK3cyMuGvTmvDUWjoL7QgeaYZJ9gL5K2g8zcw29wJH0gtU_K3K0MJM3m7339M8AYvBayd32Bv1p_FN7i1bTN3_iGY9-cAH_GaxXokQoOk8aXn1JrY5vTxBt4wCRJKQa1lp7486RD_H9p7y-1CsFc065t9VcCQ",
    menu: [
      {
        id: "s1",
        name: "Spicy Tuna Roll",
        description: "Fresh tuna with spicy mayo and cucumber.",
        price: 12.00,
        categoryId: "Main Courses",
        image: "https://picsum.photos/200/200?random=10"
      }
    ]
  },
  {
    id: "r3",
    name: "The Burger Joint",
    category: "American",
    rating: 4.9,
    deliveryTime: "15-25 min",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDprsV2CVf0ZgQg9vzgZfCgUX-JtqZjE2hq38PeMNNlhXuM60bJLy1WiS6y8ix1btKYZhqxxkG9c-W2MP1AGRHxP9ldPNQ_x4bfdY7VACZHNZTs8BC67bbsmvkpZKf3P6NbiQkusZiyD0LnqiInFosDR8IlF9niCJFoXjX7ix3EyWkA6hoTvv6R_sPxYnL9Vc8Pi-U7gAPJjyS8wn2733Z-QOjqMBH4pSDdAOb43lvn8XnlQ8ppCxso1Az3fWIklC7J4qzhHTRla-A",
    menu: [
       {
        id: "b1",
        name: "Classic Cheeseburger",
        description: "Extra cheese, no onions",
        price: 9.99,
        categoryId: "Main Courses",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB638QuV6_92shT0pC6SsbEJFDKBqu_FQ9X9yG7bHO4hDLYWdiqZuRLMmK-zNWGp2BTbCXAx2_UCZba0ZDWcQ0ckNPqo1MPUsdn1LOVlkte8lWdjY_xzHWhB3KZxBfzdlw_AmxWwyw5TeEm28T1zB-UVHQQX-pu4NSlzdy_Ib-NwtT4hO2uBxIGb6o7mokGk624xV7UVZJES5FQhdnVWeTsDB2WJtehD_WcTwvNhJCRlr_NUJCbUnO_eZEHFKKxXd9MlYEkn-oAuXY"
      },
      {
        id: "b2",
        name: "Crispy French Fries",
        description: "Large portion of golden fries.",
        price: 3.50,
        categoryId: "Sides",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDxa-p4qrw7ccZegZuB_fXMlUPkqMlkMkmme2dDB7-zebsAlYjCSEYYHatCOqOtHIIsCEYrCFxzGPj4YESz1orsptha5gIo71_PmNvhBmohc4HAG6mB6MLfiKseVWyxH5RhqKhYy48VhgM71RLqbP4pXYHRWcLwAvhyHxfLcT3-7WzNaWQqPy9k8ncWn81G-KClTRa24_-6d8gyMBO-rjFuYoNO_a-pPnbwH0tSzHFkFaXkjmJ2N_-LRPeDyZ1FQUcW4yWV9gkoUo"
      },
      {
        id: "b3",
        name: "Vanilla Milkshake",
        description: "Creamy vanilla shake with whipped cream.",
        price: 5.50,
        categoryId: "Beverages",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD6mx89GTtJaHzzDRjSJ-pqQKlniJEsvLxhk3RMYDKetDpmR35Ll1KAeKELeg8hxisNfvzf6APOMrbUFLLbv5LSvdIkPSIM25lCwLKfQl_0sXgdQUfaWlqCbvasflsXpby8APyHiT2rLAAmyRuTbD8BGGlHgZJ2LjkK5L15mkV0VmoqbciqO8swYsAEC4gAQm5EtRTI58WoJrl6s-eWMfHjzduM22fWHVDoUzUnS7-G6p4lOM5viHS3_L52muYDbvh9MHUiA2WZ2j8"
      }
    ]
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'All', icon: 'Restaurant' },
  { id: 'top-rated', name: 'Top Rated', icon: 'Star' },
  { id: 'fast', name: 'Fast Delivery', icon: 'Clock' },
  { id: 'offers', name: 'Offers', icon: 'Tag' },
  { id: 'italian', name: 'Italian', icon: 'Pizza' },
  { id: 'asian', name: 'Asian', icon: 'Utensils' },
];