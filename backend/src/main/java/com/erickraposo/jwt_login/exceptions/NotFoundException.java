package com.erickraposo.jwt_login.exceptions;

public class NotFoundException extends RuntimeException{
    public NotFoundException() { super("Not Found"); }

    public NotFoundException(String message) { super(message); }
}
