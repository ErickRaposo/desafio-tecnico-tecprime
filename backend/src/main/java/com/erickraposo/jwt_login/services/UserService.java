package com.erickraposo.jwt_login.services;

import com.erickraposo.jwt_login.domain.user.User;
import com.erickraposo.jwt_login.dto.auth.ChangePasswordRequestDTO;
import com.erickraposo.jwt_login.dto.auth.UserDetailsResponseDTO;
import com.erickraposo.jwt_login.exceptions.ChangePasswordException;
import com.erickraposo.jwt_login.exceptions.UserNotFoundException;
import com.erickraposo.jwt_login.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.Principal;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {
    private final PasswordEncoder passwordEncoder;
    private final UserRepository repository;

    public User getUserByEmail(String email) {
        return repository.findByEmail(email).orElseThrow(() -> new UserNotFoundException("User Not Found"));
    }

    public Optional<User> findByEmail(String email) {
        return repository.findByEmail(email);
    }

    public User registerUser(User user) {
        return repository.save(user);
    }

    public void updatePassword(User user, String password) {
        user.setPassword(passwordEncoder.encode(password));
        repository.save(user);
    }

    public void changePassword(ChangePasswordRequestDTO data, Principal connectedUser) {
        User user = getAuthenticatedUser(connectedUser);

        if (passwordEncoder.matches(data.password(), user.getPassword())){
            if (data.newPassword().equals(data.confirmPassword())) {
                user.setPassword(passwordEncoder.encode(data.newPassword()));
                repository.save(user);
                return;
            }
            throw new ChangePasswordException("The passwords do not match");
        }
        throw new ChangePasswordException("The password is incorrect");
    }

    public UserDetailsResponseDTO getUserDetails(Principal connectedUser) {
        User user = getAuthenticatedUser(connectedUser);

        return new UserDetailsResponseDTO(user.getName(), user.getEmail());
    }

    public User getAuthenticatedUser(Principal connectedUser) {
        return (User) ((UsernamePasswordAuthenticationToken) connectedUser).getPrincipal();
    }
}