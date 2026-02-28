package com.erickraposo.jwt_login.services;

import com.erickraposo.jwt_login.domain.user.User;
import com.erickraposo.jwt_login.dto.LoginRequestDTO;
import com.erickraposo.jwt_login.dto.RegisterRequestDTO;
import com.erickraposo.jwt_login.exceptions.ExistingEmailException;
import com.erickraposo.jwt_login.exceptions.UserNotFoundException;
import com.erickraposo.jwt_login.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthenticationService {
    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    public User signup(RegisterRequestDTO input) {
        Optional<User> user = userService.findByEmail(input.email());

        if (user.isEmpty()){
            User newUser = new User();

            newUser.setPassword(passwordEncoder.encode(input.password()));
            newUser.setEmail(input.email());
            newUser.setName(input.name());
            newUser.setRole(input.role());

            return userService.registerUser(newUser);
        }

        throw new ExistingEmailException();
    }

    public User authenticate(LoginRequestDTO input) {
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                    input.email(),
                    input.password()
            )
        );

        return userService.findByEmail(input.email()).orElseThrow(UserNotFoundException::new);
    }
}
