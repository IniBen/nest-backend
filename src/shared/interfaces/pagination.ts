export interface PaginatedResult<T> {
    data: T[]; // array of items for the current page
    total: number; // total number of items in the collection
    page: number; // current page number
    limit: number; // number of items per page
    totalPages: number; // total number of pages
}
export interface PaginatedResultFacility<T> {
    data: T[]; // array of items for the current page
    total: number; // total number of items in the collection
    page: number; // current page number
    limit: number; // number of items per page
    totalPages: number; // total number of pages
    facilityId:string
}