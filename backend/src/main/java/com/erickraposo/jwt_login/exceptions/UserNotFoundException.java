package com.erickraposo.jwt_login.exceptions;

public class UserNotFoundException extends RuntimeException {
    public UserNotFoundException() { super("User Not Found"); }

    public UserNotFoundException(String message) { super(message); }
}
