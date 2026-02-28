package com.erickraposo.jwt_login.controllers;

import com.erickraposo.jwt_login.dto.ChangePasswordRequestDTO;
import com.erickraposo.jwt_login.dto.UserDetailsResponseDTO;
import com.erickraposo.jwt_login.services.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @PostMapping("/change-password")
    public ResponseEntity<String> changePassword(@RequestBody @Valid ChangePasswordRequestDTO data, Principal connectedUser) {
        userService.changePassword(data, connectedUser);

        return ResponseEntity.ok().build();
    }

    @GetMapping("/details")
    public ResponseEntity<UserDetailsResponseDTO> getUserDetails(Principal connectedUser) {
        UserDetailsResponseDTO userDetailsResponseDTO = userService.getUserDetails(connectedUser);

        return ResponseEntity.ok(userDetailsResponseDTO);
    }
}
