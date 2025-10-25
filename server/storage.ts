import { 
  type Product, 
  type InsertProduct,
  type Order,
  type InsertOrder,
  type ContactMessage,
  type InsertContactMessage
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  searchProducts(query: string): Promise<Product[]>;
  
  createOrder(order: InsertOrder): Promise<Order>;
  getOrderById(id: string): Promise<Order | undefined>;
  updateOrderPayment(id: string, stripePaymentId: string, status: string): Promise<Order | undefined>;
  
  saveContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private orders: Map<string, Order>;
  private contactMessages: Map<string, ContactMessage>;

  constructor() {
    this.products = new Map();
    this.orders = new Map();
    this.contactMessages = new Map();
    this.initializeProducts();
  }

  private initializeProducts() {
    const initialProducts: Product[] = [
      {
        id: "1",
        name: "Cartão de Visita Premium",
        description: "Cartões de visita profissionais impressos em papel de alta gramatura com acabamento premium. Ideal para causar uma excelente primeira impressão. Pacote com 100 unidades.",
        price: "89.90",
        category: "Cartões",
        image: "/assets/business-cards.png",
        sizes: ["85x54mm (Padrão)", "90x50mm"],
        finishes: ["Fosco", "Brilhante", "Verniz Localizado"],
      },
      {
        id: "2",
        name: "Cartão de Visita Econômico",
        description: "Cartões de visita com excelente custo-benefício, impressos em papel de qualidade. Perfeito para grandes quantidades. Pacote com 100 unidades.",
        price: "59.90",
        category: "Cartões",
        image: "/assets/business-cards.png",
        sizes: ["85x54mm (Padrão)"],
        finishes: ["Fosco", "Brilhante"],
      },
      {
        id: "3",
        name: "Panfleto A5 Colorido",
        description: "Panfletos coloridos em formato A5, perfeitos para divulgar seu negócio ou evento. Impressão 4x4 cores em papel couché. Pacote com 1000 unidades.",
        price: "149.90",
        category: "Panfletos",
        image: "/assets/flyers.png",
        sizes: ["A5 (148x210mm)", "A6 (105x148mm)"],
        finishes: ["Fosco", "Brilhante"],
      },
      {
        id: "4",
        name: "Panfleto A4 Frente e Verso",
        description: "Panfletos em formato A4 com impressão frente e verso, ideal para materiais promocionais com mais informações. Pacote com 1000 unidades.",
        price: "199.90",
        category: "Panfletos",
        image: "/assets/flyers.png",
        sizes: ["A4 (210x297mm)"],
        finishes: ["Fosco", "Brilhante"],
      },
      {
        id: "5",
        name: "Folder Triplo",
        description: "Folders com dobra tripla, ideais para apresentações comerciais e materiais promocionais detalhados. Impressão 4x4 cores. Pacote com 500 unidades.",
        price: "199.90",
        category: "Folders",
        image: "/assets/folders.png",
        sizes: ["A4 Aberto", "Carta Aberto"],
        finishes: ["Fosco", "Brilhante", "Laminação"],
      },
      {
        id: "6",
        name: "Folder Duplo Premium",
        description: "Folders com dobra dupla em papel premium, perfeito para catálogos e apresentações empresariais. Pacote com 500 unidades.",
        price: "159.90",
        category: "Folders",
        image: "/assets/folders.png",
        sizes: ["A4 Aberto", "Carta Aberto"],
        finishes: ["Fosco", "Brilhante", "Laminação"],
      },
      {
        id: "7",
        name: "Sacola Kraft Personalizada",
        description: "Sacolas de papel kraft personalizadas, ecológicas e resistentes. Perfeitas para lojas e eventos. Alças reforçadas. Pacote com 100 unidades.",
        price: "259.90",
        category: "Sacolas",
        image: "/assets/bags.png",
        sizes: ["P (20x15x8cm)", "M (30x20x10cm)", "G (40x30x12cm)"],
        finishes: ["Natural", "Branco", "Colorido"],
      },
      {
        id: "8",
        name: "Sacola Papel Branco",
        description: "Sacolas de papel branco offset, ideais para personalização com sua marca. Resistente e elegante. Pacote com 100 unidades.",
        price: "229.90",
        category: "Sacolas",
        image: "/assets/bags.png",
        sizes: ["P (20x15x8cm)", "M (30x20x10cm)", "G (40x30x12cm)"],
        finishes: ["Branco", "Colorido"],
      },
    ];

    initialProducts.forEach(product => {
      this.products.set(product.id, product);
    });
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.category === category
    );
  }

  async searchProducts(query: string): Promise<Product[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.products.values()).filter(
      (product) =>
        product.name.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery)
    );
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...insertOrder,
      id,
      stripePaymentId: null,
      status: "pending",
      createdAt: new Date(),
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrderById(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async updateOrderPayment(
    id: string,
    stripePaymentId: string,
    status: string
  ): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (order) {
      const updated = { ...order, stripePaymentId, status };
      this.orders.set(id, updated);
      return updated;
    }
    return undefined;
  }

  async saveContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.contactMessages.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
