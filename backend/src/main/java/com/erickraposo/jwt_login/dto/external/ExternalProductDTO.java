package com.erickraposo.jwt_login.dto.external;

public record ExternalProductDTO(
        Integer id,
        String title,
        Float price,
        String description,
        String category,
        String image
) {}
