export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    isVeg: boolean;
    category: string;
}

export interface Restaurant {
    id: string;
    name: string;
    image: string;
    cuisine: string[];
    rating: number; // 1-5
    deliveryTime: string; // e.g., "30-40 mins"
    costForTwo: string; // e.g., "₹500 for two"
    location: string;
    city: string;
    menu: MenuItem[];
    externalLink: string; // URL to Zomato/Swiggy/Official Site
    promoted?: boolean;
}
