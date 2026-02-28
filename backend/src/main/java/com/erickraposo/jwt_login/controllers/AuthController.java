package com.erickraposo.jwt_login.controllers;

import com.erickraposo.jwt_login.domain.token.refreshToken.RefreshToken;
import com.erickraposo.jwt_login.domain.token.refreshToken.RefreshTokenRequestDTO;
import com.erickraposo.jwt_login.domain.token.refreshToken.RefreshTokenResponseDTO;
import com.erickraposo.jwt_login.domain.user.User;
import com.erickraposo.jwt_login.dto.*;
import com.erickraposo.jwt_login.exceptions.ExistingEmailException;
import com.erickraposo.jwt_login.exceptions.TokenRefreshException;
import com.erickraposo.jwt_login.infra.security.JwtService;
import com.erickraposo.jwt_login.services.AuthenticationService;
import com.erickraposo.jwt_login.services.PasswordResetTokenService;
import com.erickraposo.jwt_login.services.RefreshTokenService;
import com.erickraposo.jwt_login.services.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {
    private final JwtService jwtService;
    private final AuthenticationService authenticationService;
    private final UserService userService;
    private final RefreshTokenService refreshTokenService;
    private final PasswordResetTokenService passwordResetTokenService;

    @PostMapping("/signup")
    public ResponseEntity<Void> register(@RequestBody @Valid RegisterRequestDTO registerUserDto) {
        authenticationService.signup(registerUserDto);

        return ResponseEntity.ok().build();
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> authenticate(@RequestBody @Valid LoginRequestDTO data) {
        User authenticatedUser = authenticationService.authenticate(data);

        String jwtToken = jwtService.generateToken(authenticatedUser);
        RefreshToken refreshToken = refreshTokenService.createRefreshToken(authenticatedUser.getId());

        return ResponseEntity.ok(new AuthResponseDTO(jwtToken, refreshToken.getToken()));
    }

    @PostMapping("/refresh-token")
    public ResponseEntity<RefreshTokenResponseDTO> refreshToken(@RequestBody @Valid RefreshTokenRequestDTO data) {
        User user = refreshTokenService.processRefreshToken(data.refreshToken());

        String accessToken = jwtService.generateToken(user);

        return ResponseEntity.ok(new RefreshTokenResponseDTO(accessToken, data.refreshToken()));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<Void> forgotPassword(@RequestBody @Valid ForgotPasswordRequestDTO data) {
        User user = userService.getUserByEmail(data.email());

        passwordResetTokenService.createPasswordResetTokenForUser(user);

        return ResponseEntity.ok().build();
    }

    @GetMapping("/password-reset/validate/{token}")
    public ResponseEntity<ValidatePasswordResetTokenDTO> validatePasswordResetToken(@PathVariable String token){
        return ResponseEntity.ok(passwordResetTokenService.validatePasswordResetToken(token));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<Void> resetPassword(@RequestBody ResetPasswordDTO data) {
        passwordResetTokenService.resetPassword(data);

        return ResponseEntity.noContent().build();
    }
}