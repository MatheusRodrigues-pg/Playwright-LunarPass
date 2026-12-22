export interface LunarBase {
    id: string,
    name: string,
    shortName: string,
    tagline: string,
    description: string,
    imageUrl: string | null,
    sortOrder: number,
    isActive: boolean
}

export interface Mission {
    id: string,
    rocket: string,
    baseId: string,
    departureDate: string,
    returnDate: string,
    price: number
}

export interface Reservation {
    id: string,
    missionId: string,
    reservationCode: string,
    contactEmail: string,
    totalPrice: number,
    status: 'confirmed' | 'cancelled'
}

export interface Ticket {
    id: string,
    reservationId: string,
    missionId: string,
    seat: 'A1' | 'A2' | 'B1' | 'B2',
    fullName: string,
    document: string
}

export type StripePaymentStatus = 'approved' | 'declined' | 'incorrect_card_data'

export interface StripePaymentResponse {
    status: StripePaymentStatus,
    message: string,
    brand: 'Visa' | 'Mastercard',
    paymentId?: string
}