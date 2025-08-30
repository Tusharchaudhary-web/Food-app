let restaurants = [
  {
    "info": {
      "id": "53789",
      "name": "Pizza Hut",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/9/7f73145e-55b7-43c3-b9d2-1da8e906ae9d_53789.JPG",
      "locality": "Logix Mall",
      "areaName": "Golf Course",
      "costForTwo": "₹350 for two",
      "cuisines": [
        "Pizzas"
      ],
      "avgRating": 4.3,
      "parentId": "721",
      "avgRatingString": "4.3",
      "totalRatingsString": "1.2K+",
      "sla": {
        "deliveryTime": 33,
      }
    }
  },

  {
    "info": {
      "id": "45512",
      "name": "Theobroma",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/8/14/7158cf9a-0a26-43a3-b0c1-690b6bf5b3d7_45512.JPG",
      "locality": "Morna",
      "areaName": "Sector 34",
      "costForTwo": "₹400 for two",
      "cuisines": [
        "Bakery",
        "Desserts"
      ],
      "avgRating": 4.6,
      "parentId": "1040",
      "avgRatingString": "4.6",
      "totalRatingsString": "16K+",
      "sla": {
        "deliveryTime": 23,
        "lastMileTravel": 2.4,
      }
    }
  },
  {
    "info": {
      "id": "736176",
      "name": "Olio - The Wood Fired Pizzeria",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/17/6075c5c4-e4d3-43f6-b481-62f9f8cfa2b1_736176.JPG",
      "locality": "D Block",
      "areaName": "Sector 10",
      "costForTwo": "₹300 for two",
      "cuisines": [
        "Pizzas",
        "Pastas",
        "Italian",
        "Fast Food",
        "Snacks",
        "Beverages",
        "Desserts"
      ],
      "avgRating": 4.4,
      "parentId": "11633",
      "avgRatingString": "4.4",
      "totalRatingsString": "2.4K+",
      "sla": {
        "deliveryTime": 38,
        "lastMileTravel": 4,
      }
    }
  },
  {
    "info": {
      "id": "553848",
      "name": "Big Bowl",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/6/22/deff0d02-ca1d-4ef9-9d62-b0cbeabf33d3_553848.JPG",
      "locality": "C Block",
      "areaName": "Sector 18",
      "costForTwo": "₹250 for two",
      "cuisines": [
        "Chinese",
        "Tibetan",
        "Desserts"
      ],
      "avgRating": 4.2,
      "parentId": "434792",
      "avgRatingString": "4.2",
      "totalRatingsString": "1.8K+",
      "sla": {
        "deliveryTime": 59,
      }
    }
  },

  {
    "info": {
      "id": "642801",
      "name": "Baskin Robbins - Ice Cream Desserts",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/4/24/5ce15af6-3ad1-4e76-8618-10d9133efdcb_642801.JPG",
      "locality": "Haldiram Spice Mall",
      "areaName": "Sector 25",
      "costForTwo": "₹250 for two",
      "cuisines": [
        "Desserts",
        "Ice Cream"
      ],
      "avgRating": 4.7,
      "veg": true,
      "parentId": "5588",
      "avgRatingString": "4.7",
      "totalRatingsString": "68",
      "sla": {
        "deliveryTime": 27,
      }
    }
  },
  {
    "info": {
      "id": "21877",
      "name": "Subway",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/12/85ddb51d-e7f6-407c-8d57-b9356df915ff_21877.jpg",
      "locality": "Sector 32",
      "areaName": "Sector 32",
      "costForTwo": "₹350 for two",
      "cuisines": [
        "sandwich",
        "Salads",
        "wrap",
        "Healthy Food"
      ],
      "avgRating": 4.3,
      "parentId": "2",
      "avgRatingString": "4.3",
      "totalRatingsString": "8.4K+",
      "sla": {
        "deliveryTime": 23,
      }
    }
  },
  {
    "info": {
      "id": "21239",
      "name": "Burger King",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/18/9e14fd7c-0bd4-4f06-86c4-db169bf00998_21239.jpg",
      "locality": "Sector 38",
      "areaName": "Sector 38",
      "costForTwo": "₹350 for two",
      "cuisines": [
        "Burgers",
        "American"
      ],
      "avgRating": 4.4,
      "parentId": "166",
      "avgRatingString": "4.4",
      "totalRatingsString": "25K+",
      "sla": {
        "deliveryTime": 23,
      }
    }
  },
  {
    "info": {
      "id": "253735",
      "name": "McDonald's",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/1/9/d4b98c24-5546-4031-86f7-8cd6be9ebc01_253735.JPG",
      "locality": "Supertech Shopprix Mall",
      "areaName": "Sector 61",
      "costForTwo": "₹400 for two",
      "cuisines": [
        "American"
      ],
      "avgRating": 4.5,
      "parentId": "630",
      "avgRatingString": "4.5",
      "totalRatingsString": "26K+",
      "sla": {
        "deliveryTime": 24,
      }
    }
  },
  {
    "info": {
      "id": "774109",
      "name": "KFC",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/12/9/bc2f906b-06d2-4077-9b91-21565a777b9c_774109.JPG",
      "locality": "Sector- 32",
      "areaName": "Wave Mall",
      "costForTwo": "₹400 for two",
      "cuisines": [
        "Burgers",
        "Fast Food",
        "Rolls & Wraps"
      ],
      "avgRating": 4.1,
      "parentId": "547",
      "avgRatingString": "4.1",
      "totalRatingsString": "2.5K+",
      "sla": {
        "deliveryTime": 19,
      }
    }
  },
  {
    "info": {
      "id": "692269",
      "name": "Blue Tokai Coffee Roasters",
      "cloudinaryImageId": "1a0521375f07155eda2f1ed263206831",
      "locality": "Central Market",
      "areaName": "Noida Sector 50",
      "costForTwo": "₹600 for two",
      "cuisines": [
        "Cafe",
        "Coffee",
        "Beverages"
      ],
      "avgRating": 4.7,
      "parentId": "2682",
      "avgRatingString": "4.7",
      "totalRatingsString": "592",
      "sla": {
        "deliveryTime": 26,
      }
    }
  },
  {
    "info": {
      "id": "142001",
      "name": "Salad Days",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/4/29/4fce9c06-4bd0-4f09-ace3-cc9696893b59_142001.jpg",
      "locality": "Golf Course Road",
      "areaName": "Golf Course",
      "costForTwo": "₹500 for two",
      "cuisines": [
        "Salads"
      ],
      "avgRating": 4.6,
      "parentId": "796",
      "avgRatingString": "4.6",
      "totalRatingsString": "10K+",
      "sla": {
        "deliveryTime": 27,
      }
    }
  },
  {
    "info": {
      "id": "62945",
      "name": "LunchBox - Meals and Thalis",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/10/16/2a079418-507f-4043-8d66-599e2a124270_62945.jpg",
      "locality": "Sector 41 FC",
      "areaName": "Sector 50 Noida",
      "costForTwo": "₹200 for two",
      "cuisines": [
        "Thalis",
        "North Indian",
        "Biryani"
      ],
      "avgRating": 4.2,
      "parentId": "4925",
      "avgRatingString": "4.2",
      "totalRatingsString": "9.5K+",
      "sla": {
        "deliveryTime": 24,
      }
    }
  },
  {
    "info": {
      "id": "393167",
      "name": "The Belgian Waffle Co.",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/16/e9578150-a71e-444f-993d-6d2cc94b8ee6_393167.jpg",
      "locality": "Sector 32",
      "areaName": "Sector 32",
      "costForTwo": "₹200 for two",
      "cuisines": [
        "Waffle",
        "Desserts",
        "Ice Cream"
      ],
      "avgRating": 4.6,
      "parentId": "2233",
      "avgRatingString": "4.6",
      "totalRatingsString": "2.4K+",
      "sla": {
        "deliveryTime": 24,
      }
    }
  },
  {
    "info": {
      "id": "647279",
      "name": "La Pino'z Pizza",
      "cloudinaryImageId": "d20fdc8c86aa8bd0638f47dd013d46f9",
      "locality": "Sector 51",
      "areaName": "Sector 51",
      "costForTwo": "₹400 for two",
      "cuisines": [
        "Pizzas",
        "Pastas",
        "Italian",
        "Desserts",
        "Beverages"
      ],
      "avgRating": 4,
      "parentId": "4961",
      "avgRatingString": "4.0",
      "totalRatingsString": "5.8K+",
      "sla": {
        "deliveryTime": 24,
      }
    }
  },
  {
    "info": {
      "id": "25687",
      "name": "Theos - Patisserie",
      "cloudinaryImageId": "ymbrqz5k9c9gohwj8tuc",
      "locality": "Sector 50",
      "areaName": "Sector 50",
      "costForTwo": "₹600 for two",
      "cuisines": [
        "Bakery",
        "Desserts"
      ],
      "avgRating": 4.7,
      "parentId": "215659",
      "avgRatingString": "4.7",
      "totalRatingsString": "15K+",
      "sla": {
        "deliveryTime": 19,
      }
    }
  },
  {
    "info": {
      "id": "12556",
      "name": "Bikkgane Biryani",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/1/15/b1545c94-ec8b-4a92-905a-c2f9caab5e14_12556.jpg",
      "locality": "Sector 18",
      "areaName": "Sector 18",
      "costForTwo": "₹400 for two",
      "cuisines": [
        "Biryani",
        "Hyderabadi",
        "Andhra",
        "South Indian",
        "North Indian",
        "Mughlai",
        "Kebabs"
      ],
      "avgRating": 4.4,
      "parentId": "5070",
      "avgRatingString": "4.4",
      "totalRatingsString": "20K+",
      "sla": {
        "deliveryTime": 41,
      }
    }
  },

  {
    "info": {
      "id": "752497",
      "name": "Bakingo",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/8/13/ed2952bc-4cdd-4210-b6a1-f893c080e421_752497.JPG",
      "locality": "Sadarpur",
      "areaName": "Sector-45",
      "costForTwo": "₹300 for two",
      "cuisines": [
        "Bakery",
        "Desserts",
        "Beverages",
        "Snacks"
      ],
      "avgRating": 4.6,
      "parentId": "3818",
      "avgRatingString": "4.6",
      "totalRatingsString": "4.6K+",
      "sla": {
        "deliveryTime": 24,
      }
    }
  },
  {
    "info": {
      "id": "157801",
      "name": "The Good Bowl",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/11/15/b5d72e13-51d2-4ada-b51f-15aabf7af53c_157801.jpg",
      "locality": "Sector 41 FC",
      "areaName": "Sector 41",
      "costForTwo": "₹400 for two",
      "cuisines": [
        "Biryani",
        "Pastas",
        "Punjabi",
        "Desserts",
        "Beverages"
      ],
      "avgRating": 4.3,
      "parentId": "7918",
      "avgRatingString": "4.3",
      "totalRatingsString": "2.0K+",
      "sla": {
        "deliveryTime": 22,
      }
    }
  },
  {
    "info": {
      "id": "17834",
      "name": "Behrouz Biryani",
      "cloudinaryImageId": "a4ffed13eb197c6df43dfe1c756560e5",
      "locality": "Sector 41 FC",
      "areaName": "Sector 41 Noida",
      "costForTwo": "₹500 for two",
      "cuisines": [
        "Biryani",
        "North Indian",
        "Kebabs",
        "Mughlai",
        "Beverages",
        "Desserts"
      ],
      "avgRating": 4.3,
      "parentId": "1803",
      "avgRatingString": "4.3",
      "totalRatingsString": "11K+",
      "sla": {
        "deliveryTime": 23,
      }
    }
  },
  {
    "info": {
      "id": "18517",
      "name": "Wow! Momo",
      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/30/179f0d28-ed69-4ae8-a951-c05912c1c395_18517.jpg",
      "locality": "Logix City Centre",
      "areaName": "Golf Course",
      "costForTwo": "₹300 for two",
      "cuisines": [
        "Momos",
        "Chinese",
        "fastfood",
        "Asian",
        "Beverages"
      ],
      "avgRating": 4.1,
      "parentId": "1776",
      "avgRatingString": "4.1",
      "totalRatingsString": "6.6K+",
      "sla": {
        "deliveryTime": 31,

      }
    }
  }
]

export default restaurants;