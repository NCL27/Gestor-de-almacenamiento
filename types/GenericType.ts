export interface GenericType<T> {
    payload:    T;
    success:    boolean;
    statuscode: number;
    message:    string;
}