package com.erickraposo.jwt_login.services;

import com.erickraposo.jwt_login.domain.token.refreshToken.RefreshToken;
import com.erickraposo.jwt_login.domain.user.User;
import com.erickraposo.jwt_login.exceptions.TokenRefreshException;
import com.erickraposo.jwt_login.exceptions.UserNotFoundException;
import com.erickraposo.jwt_login.repositories.RefreshTokenRepository;
import com.erickraposo.jwt_login.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RefreshTokenService {
    @Value("${api.security.jwt.refresh-expiration-time}")
    private Long refreshJwtExpiration;

    private final RefreshTokenRepository refreshTokenRepository;
    private final UserRepository userRepository;

    public Optional<RefreshToken> findByToken(String token) {
        return refreshTokenRepository.findByToken(token);
    }

    public RefreshToken createRefreshToken(String userId) {
        RefreshToken refreshToken = new RefreshToken();

        refreshToken.setUser(userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("User not Found")));
        refreshToken.setExpiryDate(LocalDateTime.now().plus(refreshJwtExpiration, ChronoUnit.MILLIS));
        refreshToken.setToken(UUID.randomUUID().toString());

        refreshToken = refreshTokenRepository.save(refreshToken);
        return refreshToken;
    }

    public RefreshToken verifyExpiration(RefreshToken token) {
        if (token.getExpiryDate().compareTo(LocalDateTime.now()) < 0) {
            refreshTokenRepository.delete(token);
            throw new TokenRefreshException(token.getToken(), "Refresh token was expired. Please make a new signin request");
        }

        return token;
    }

    public User processRefreshToken(String token) {
        RefreshToken refreshToken = findByToken(token).orElseThrow(() -> new TokenRefreshException(token, "Refresh token is not in database!"));

        verifyExpiration(refreshToken);

        return refreshToken.getUser();
    }

    @Transactional
    public int deleteByUserId(String userId) {
        return refreshTokenRepository.deleteByUser(userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("User not found")));
    }
}