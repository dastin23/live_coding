export interface Vehicle {
    id: number;
    plate_number: string;
    brand: string;
    type: string;
    year: number;
    status: "available" | "maintenance" | "used";
}