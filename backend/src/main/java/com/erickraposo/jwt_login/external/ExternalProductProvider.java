package com.erickraposo.jwt_login.external;

import com.erickraposo.jwt_login.dto.external.ExternalProductDTO;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Random;

@Service
public class ExternalProductProvider implements ProductProvider {

    private final RestTemplate restTemplate = new RestTemplate();

    @Override
    public List<ExternalProductDTO> getProducts() {
        String url = "https://fakestoreapi.com/products";

        ExternalProductDTO[] response = restTemplate.getForObject(
                url,
                ExternalProductDTO[].class
        );

        if (response == null) {
            return Collections.emptyList();
        }

        return Arrays.stream(response).toList();
    }
}