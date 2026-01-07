import { restaurants } from "@/data/restaurants";
import { Restaurant } from "@/types";

export function getAllRestaurants(): Promise<Restaurant[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(restaurants), 500); // Simulate network delay
    });
}

export function getRestaurantById(id: string): Promise<Restaurant | undefined> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(restaurants.find((r) => r.id === id)), 300);
    });
}

export function searchRestaurants(query: string): Promise<Restaurant[]> {
    const lowerQuery = query.toLowerCase();
    return new Promise((resolve) => {
        const results = restaurants.filter(
            (r) =>
                r.name.toLowerCase().includes(lowerQuery) ||
                r.city.toLowerCase().includes(lowerQuery) ||
                r.cuisine.some((c) => c.toLowerCase().includes(lowerQuery))
        );
        setTimeout(() => resolve(results), 400);
    });
}

export function getTrendingRestaurants(): Promise<Restaurant[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(restaurants), 300);
    });
}
