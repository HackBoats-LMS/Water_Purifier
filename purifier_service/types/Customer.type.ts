export type customer = {
    name:string;
    phone_number:string;
    email:string | null;
    address:string;
    house_no?:string | null;
    building_name?:string | null;
    landmark?:string | null;
    pincode?:string | null;
    purifier_model_name:string;
    purifier_model_number?:string | null;
    customer_type:string;
    expiry_date?:string | null;
    service_interval_months:number;
    last_service_date?:string | null;
    purchase_date?:string | null;
    warranty_duration_months?:number | null;
    warranty_expiry_date?:string | null;
    id:number;
    
}