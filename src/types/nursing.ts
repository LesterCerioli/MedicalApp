
export type Department = 'ICU' | 'Emergency' | 'Pediatrics' | 'Surgery' | 'General';
export type Shift = 'Day' | 'Night' | 'Evening' | 'Rotating';

export interface Nurse {
    id: string;
    name: string;
    role: string;
    email: string;
}
export interface Team {
    id: string;
    name: string;
    department: Department;
    shift: Shift;
    nurses: Nurse[];
}