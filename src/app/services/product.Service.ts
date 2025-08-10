import { Injectable } from "@angular/core";
import { Product } from "../models/product";
import { HttpClient } from "@angular/common/http";
import { Observable, retry } from "rxjs";
import { url } from "inspector";

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:3000/products'; // Example API URL
  constructor(private http: HttpClient) { }


  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl)
    .pipe(retry(3)); // Retry the request up to 3 times in case of failure
  }

  getProductById(id: number): Observable<Product>{
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Product>(url);
  }
}
