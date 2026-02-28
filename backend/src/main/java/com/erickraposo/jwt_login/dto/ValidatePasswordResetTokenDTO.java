package com.erickraposo.jwt_login.dto;

public record ValidatePasswordResetTokenDTO(Boolean isValid, Boolean isNotExpired) {
}
