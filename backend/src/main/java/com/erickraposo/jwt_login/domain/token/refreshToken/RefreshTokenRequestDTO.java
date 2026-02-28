package com.erickraposo.jwt_login.domain.token.refreshToken;

import jakarta.validation.constraints.NotBlank;

public record RefreshTokenRequestDTO(
        @NotBlank(message = "Refresh Token is required")
        String refreshToken
) {}
