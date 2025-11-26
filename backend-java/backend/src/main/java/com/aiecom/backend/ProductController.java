package com.aiecom.backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    @GetMapping
    public List<Product> list() {
        return List.of(
            new Product(1L, "Wireless Headphones", "Bluetooth, Noise-cancelling", 1999.0, "https://placehold.co/200x200"),
            new Product(2L, "Mechanical Keyboard", "Tactile switches, RGB", 3499.0, "https://placehold.co/200x200"),
            new Product(3L, "Fitness Smartwatch", "Heart-rate, GPS", 4999.0, "https://placehold.co/200x200")
        );
    }
}
