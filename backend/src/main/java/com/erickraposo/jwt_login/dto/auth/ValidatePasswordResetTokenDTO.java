package com.erickraposo.jwt_login.dto.auth;

public record ValidatePasswordResetTokenDTO(Boolean isValid, Boolean isNotExpired) {
}
