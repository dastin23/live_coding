export interface BusinessTrip {
    id: number;
    employee_id: number;
    vehicle_id?: number;
    destination: string;
    purpose: string;
    departure_date: string;
    return_date: string;
    status: "waiting" | "approved" | "rejected";
    vehicle?: {
        id: number;
        plate_number: string;
        brand: string;
        type: string;
    };
}