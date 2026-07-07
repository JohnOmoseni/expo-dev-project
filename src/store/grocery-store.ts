import { create } from "zustand";

export type GroceryCategory =
	| "Produce"
	| "Dairy"
	| "Bakery"
	| "Pantry"
	| "Snacks";
export type GroceryPriority = "low" | "medium" | "high";

export type GroceryItem = {
	id: string;
	name: string;
	category: GroceryCategory;
	quantity: number;
	purchased: boolean;
	priority: GroceryPriority;
};

export type CreateItemInput = {
	name: string;
	category: GroceryCategory;
	quantity: number;
	priority: GroceryPriority;
};

type ItemsResponse = { items: GroceryItem[] };
type ItemResponse = { item: GroceryItem };

type GroceryStore = {
	items: GroceryItem[];
	isLoading: boolean;
	error: string | null;
	action:
		| "idle"
		| "loadItems"
		| "addItem"
		| "updateQuantity"
		| "togglePurchased"
		| "removeItem"
		| "clearPurchased";
	loadItems: () => Promise<void>;
	addItem: (input: CreateItemInput) => Promise<GroceryItem | void>;
	updateQuantity: (id: string, quantity: number) => Promise<void>;
	togglePurchased: (id: string) => Promise<void>;
	removeItem: (id: string) => Promise<void>;
	clearPurchased: () => Promise<void>;
};

const defaultItems: GroceryItem[] = [
	{
		id: "1",
		name: "Milk",
		quantity: 1,
		purchased: false,
		category: "Dairy",
		priority: "high",
	},
	{
		id: "2",
		name: "Eggs",
		quantity: 12,
		purchased: false,
		category: "Dairy",
		priority: "high",
	},
	{
		id: "3",
		name: "Bread",
		quantity: 1,
		purchased: true,
		category: "Bakery",
		priority: "medium",
	},
];

export const useGroceryStore = create<GroceryStore>((set, get) => ({
	items: [],
	isLoading: false,
	error: null,
	action: "idle",

	loadItems: async () => {
		set({ isLoading: true, error: null, action: "loadItems" });
		try {
			const res = await fetch("/api/items");
			const payload = (await res.json()) as ItemsResponse;

			// if (!res.ok) throw new Error(`Request failed (${res.status})`);
			console.log("Payload:", payload);
			if (payload.items?.length > 0) {
				set({ items: payload.items });
			} else {
				set({ items: defaultItems });
			}
		} catch (error) {
			console.error("Error loading items:", error);
			// set({ error: "Something went wrong" });
			set({ items: defaultItems });
		} finally {
			set({ isLoading: false });
		}
	},

	addItem: async (input) => {
		set({ error: null, action: "addItem" });
		try {
			const res = await fetch("/api/items", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name: input.name,
					category: input.category,
					quantity: Math.max(1, input.quantity),
					priority: input.priority,
				}),
			});
			const payload = (await res.json()) as ItemResponse;
			if (!res.ok) throw new Error(`Request failed (${res.status})`);

			set((state) => ({ items: [payload.item, ...state.items] }));
			return payload.item;
		} catch (error) {
			console.error("Error adding item:", error);
			set({ error: "Something went wrong" });
		}
	},
	updateQuantity: async (id, quantity) => {
		const nextQuantity = Math.max(1, quantity);
		set({ error: null, action: "updateQuantity" });

		try {
			const res = await fetch(`/api/items/${id}`, {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ quantity: nextQuantity }),
			});
			const payload = (await res.json()) as ItemResponse;
			if (!res.ok) throw new Error(`Request failed (${res.status})`);
			set((state) => ({
				items: state.items.map((item) =>
					item.id === id ? payload.item : item,
				),
			}));
		} catch (error) {
			console.error("Error updating quantity:", error);
			set({ error: "Something went wrong" });
		}
	},

	togglePurchased: async (id) => {
		const currentItem = get().items.find((item) => item.id === id);
		if (!currentItem) return;

		const nextPurchased = !currentItem.purchased;
		set({ error: null, action: "togglePurchased" });
		try {
			const res = await fetch(`/api/items/${id}`, {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ purchased: nextPurchased }),
			});

			const payload = (await res.json()) as ItemResponse;
			if (!res.ok) throw new Error(`Request failed (${res.status})`);

			set((state) => ({
				items: state.items.map((item) =>
					item.id === id ? payload.item : item,
				),
			}));
		} catch (error) {
			console.error("Error toggling purchased:", error);
			set({ error: "Something went wrong" });
		}
	},

	removeItem: async (id) => {
		set({ error: null, action: "removeItem" });
		try {
			const res = await fetch(`/api/items/${id}`, { method: "DELETE" });
			if (!res.ok) throw new Error(`Request failed (${res.status})`);

			set((state) => ({ items: state.items.filter((item) => item.id !== id) }));
		} catch (error) {
			console.error("Error removing item:", error);
			set({ error: "Something went wrong" });
		}
	},

	clearPurchased: async () => {
		set({ error: null, action: "clearPurchased" });
		try {
			const res = await fetch("/api/items/clear-purchased", { method: "POST" });
			if (!res.ok) throw new Error(`Request failed (${res.status})`);

			const items = get().items.filter((item) => !item.purchased);
			set({ items });
		} catch (error) {
			console.error("Error clearing purchased:", error);
			set({ error: "Something went wrong" });
		}
	},
}));
