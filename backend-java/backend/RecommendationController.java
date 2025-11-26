package com.aiecom.backend;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

@RestController
public class RecommendationController {

    @Autowired
    private RestTemplate restTemplate;

    @GetMapping("/api/recommend")
    public List<Integer> recommend(@RequestParam int productId) {
        String url = "http://localhost:8000/recommend?product_id=" + productId;

        Map response = restTemplate.getForObject(url, Map.class);

        return (List<Integer>) response.get("recommended");
    }
}
