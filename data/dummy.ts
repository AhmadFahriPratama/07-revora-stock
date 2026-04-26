import type { ProjectData } from "@/types";

export const projectData: ProjectData = {
  "projectId": "07",
  "folder": "07-revora-stock",
  "appName": "Revora Stock",
  "domain": "Inventory",
  "heroHeadline": "Know exactly what's in your warehouse",
  "heroSubtitle": "Track your inventory levels, manage suppliers, and prevent stockouts with real-time updates.",
  "features": [
    {
      "icon": "Package",
      "title": "Stock Tracking",
      "description": "Monitor quantities across multiple locations instantly."
    },
    {
      "icon": "AlertTriangle",
      "title": "Low Stock Alerts",
      "description": "Get notified automatically when it's time to reorder."
    },
    {
      "icon": "Truck",
      "title": "Supplier Management",
      "description": "Keep all your vendor contacts and lead times organized."
    },
    {
      "icon": "ArrowRightLeft",
      "title": "Stock Movements",
      "description": "Log incoming shipments and outgoing orders smoothly."
    }
  ],
  "stats": [
    {
      "label": "Total Items",
      "value": "12.450",
      "trend": "+120"
    },
    {
      "label": "Low Stock Items",
      "value": "24",
      "trend": "-5"
    },
    {
      "label": "Total Value",
      "value": "Rp 850.500.000",
      "trend": "+2%"
    },
    {
      "label": "Active Suppliers",
      "value": "18",
      "trend": "0"
    }
  ],
  "tableColumns": [
    {
      "key": "product",
      "label": "SKU"
    },
    {
      "key": "category",
      "label": "Product"
    },
    {
      "key": "quantity",
      "label": "Category"
    },
    {
      "key": "supplier",
      "label": "Quantity"
    },
    {
      "key": "status",
      "label": "Supplier"
    }
  ],
  "tableRows": [
    {
      "id": "SKU-1001",
      "product": "Office Chair Ergonomic",
      "category": "Furniture",
      "quantity": "45",
      "supplier": "PT. Mebel Indo",
      "status": "In Stock"
    },
    {
      "id": "SKU-1002",
      "product": "Wireless Mouse M330",
      "category": "Electronics",
      "quantity": "12",
      "supplier": "Tech Supplies Inc.",
      "status": "Low Stock"
    },
    {
      "id": "SKU-1003",
      "product": "A4 Print Paper (Rim)",
      "category": "Stationery",
      "quantity": "0",
      "supplier": "PaperWorks",
      "status": "Out of Stock"
    },
    {
      "id": "SKU-1004",
      "product": "MacBook Pro 16\"",
      "category": "Electronics",
      "quantity": "8",
      "supplier": "Apple Dist.",
      "status": "Reorder"
    },
    {
      "id": "SKU-1005",
      "product": "Standing Desk Frame",
      "category": "Furniture",
      "quantity": "25",
      "supplier": "PT. Mebel Indo",
      "status": "In Stock"
    },
    {
      "id": "SKU-1006",
      "product": "Mechanical Keyboard",
      "category": "Electronics",
      "quantity": "50",
      "supplier": "Tech Supplies Inc.",
      "status": "In Stock"
    },
    {
      "id": "SKU-1007",
      "product": "Whiteboard 120x80",
      "category": "Office",
      "quantity": "2",
      "supplier": "Stationery Plus",
      "status": "Low Stock"
    },
    {
      "id": "SKU-1008",
      "product": "HDMI Cable 2m",
      "category": "Accessories",
      "quantity": "0",
      "supplier": "Tech Supplies Inc.",
      "status": "Out of Stock"
    }
  ],
  "statuses": [
    "In Stock",
    "Low Stock",
    "Out of Stock",
    "Reorder"
  ],
  "ctaHeadline": "Never run out of your best sellers",
  "ctaSubtitle": "Stay ahead of demand and optimize your inventory levels today.",
  "ctaButtonText": "Check Inventory",
  "readmeDescription": "An inventory management dashboard for tracking stock levels, SKUs, and supplier orders.",
  "readmeFeaturesList": [
    "Real-time inventory tracking",
    "Low stock alerts",
    "Supplier database",
    "Product categorization"
  ],
  "theme": {
    "heroLayout": "centered",
    "navStyle": "transparent",
    "cardStyle": "shadow",
    "primary": "#0f766e",
    "secondary": "#14b8a6",
    "accent": "#ffffff",
    "background": "#f0fdfa",
    "text": "#134e4a",
    "heroGradient": "linear-gradient(135deg, rgba(15, 118, 110, 0.98) 0%, rgba(20, 184, 166, 0.88) 100%)",
    "heroGlow": "radial-gradient(circle at 15% 15%, rgba(20, 184, 166, 0.36) 0%, transparent 42%)",
    "heroEdge": "radial-gradient(circle at 90% 10%, rgba(255, 255, 255, 0.14) 0%, transparent 28%)",
    "surface": "rgba(15, 118, 110, 0.05)",
    "surfaceStrong": "rgba(15, 118, 110, 0.08)",
    "border": "rgba(15, 118, 110, 0.12)",
    "borderStrong": "rgba(15, 118, 110, 0.22)",
    "softText": "rgba(19, 78, 74, 0.72)",
    "primarySoft": "rgba(15, 118, 110, 0.12)",
    "secondarySoft": "rgba(20, 184, 166, 0.12)",
    "secondaryStrong": "rgba(20, 184, 166, 0.18)",
    "accentSoft": "rgba(255, 255, 255, 0.8)"
  }
};
