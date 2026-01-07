import { Restaurant } from "@/types";

export const restaurants: Restaurant[] = [
    {
        id: "1",
        name: "Indian Accent",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop",
        cuisine: ["Modern Indian", "Fine Dining"],
        rating: 4.9,
        deliveryTime: "45-55 mins",
        costForTwo: "₹5000 for two",
        location: "The Lodhi, New Delhi",
        city: "New Delhi",
        externalLink: "https://www.zomato.com/ncr/indian-accent-lodhi-road-new-delhi",
        promoted: true,
        menu: [
            {
                id: "m1",
                name: "Blue Cheese Naan",
                description: "Signature tiny naans stuffed with blue cheese.",
                price: 450,
                image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=2070",
                isVeg: true,
                category: "Starters"
            },
            {
                id: "m2",
                name: "Meetha Achar Pork Ribs",
                description: "Slow cooked pork ribs with sweet pickle glaze.",
                price: 950,
                image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=2069",
                isVeg: false,
                category: "Mains"
            }
        ]
    },
    {
        id: "2",
        name: "The Bombay Canteen",
        image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop",
        cuisine: ["Regional Indian", "Bar"],
        rating: 4.7,
        deliveryTime: "30-40 mins",
        costForTwo: "₹2500 for two",
        location: "Lower Parel, Mumbai",
        city: "Mumbai",
        externalLink: "https://www.zomato.com/mumbai/the-bombay-canteen-lower-parel",
        menu: [
            {
                id: "m3",
                name: "Eggs Kejriwal",
                description: "Toast topped with chili cheese and fried egg.",
                price: 375,
                image: "https://images.unsplash.com/photo-1525351484163-7529414395d8?auto=format&fit=crop&q=80&w=2070",
                isVeg: false,
                category: "Small Plates"
            }
        ]
    },
    {
        id: "3",
        name: "Vidyarthi Bhavan",
        image: "https://images.unsplash.com/photo-1589301760014-d929645603f8?q=80&w=2070&auto=format&fit=crop",
        cuisine: ["South Indian", "Vegetarian"],
        rating: 4.6,
        deliveryTime: "20-30 mins",
        costForTwo: "₹300 for two",
        location: "Basavanagudi, Bangalore",
        city: "Bangalore",
        externalLink: "https://www.zomato.com/bangalore/vidyarthi-bhavan-basavanagudi",
        menu: [
            {
                id: "m4",
                name: "Masala Dosa",
                description: "Classic thick dosa with red chutney and potato sagu.",
                price: 80,
                image: "https://images.unsplash.com/photo-1589301760014-d929645603f8?auto=format&fit=crop&q=80&w=2074",
                isVeg: true,
                category: "Tiffin"
            }
        ]
    },
    {
        id: "4",
        name: "Peter Cat",
        image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop",
        cuisine: ["Continental", "North Indian"],
        rating: 4.8,
        deliveryTime: "40-50 mins",
        costForTwo: "₹1500 for two",
        location: "Park Street, Kolkata",
        city: "Kolkata",
        externalLink: "https://www.zomato.com/kolkata/peter-cat-park-street-area",
        menu: [
            {
                id: "m5",
                name: "Chelo Kebab",
                description: "Butter rice with poached egg and kebabs.",
                price: 550,
                image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=2070",
                isVeg: false,
                category: "Sizzlers"
            }
        ]
    },
    {
        id: "5",
        name: "Paradise Biryani",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2070&auto=format&fit=crop",
        cuisine: ["Biryani", "Mughlai"],
        rating: 4.5,
        deliveryTime: "30-45 mins",
        costForTwo: "₹800 for two",
        location: "Secunderabad, Hyderabad",
        city: "Hyderabad",
        externalLink: "https://www.zomato.com/hyderabad/paradise-biryani-secunderabad",
        menu: [
            {
                id: "m6",
                name: "Hyderabadi Chicken Biryani",
                description: "World famous biryani with aromatic spices.",
                price: 350,
                image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2070",
                isVeg: false,
                category: "Mains"
            }
        ]
    },
    {
        id: "6",
        name: "Tunday Kababi",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2070&auto=format&fit=crop",
        cuisine: ["Awadhi", "Kebabs"],
        rating: 4.8,
        deliveryTime: "40-50 mins",
        costForTwo: "₹600 for two",
        location: "Aminabad, Lucknow",
        city: "Lucknow",
        externalLink: "https://www.zomato.com/lucknow/tunday-kababi-aminabad",
        menu: [
            {
                id: "m7",
                name: "Galouti Kebab",
                description: "Melt in mouth minced meat kebabs.",
                price: 280,
                image: "https://images.unsplash.com/photo-1628294895690-3484218ec7e0?q=80&w=2070",
                isVeg: false,
                category: "Starters"
            }
        ]
    }
];
