package com.erickraposo.jwt_login.exceptions;

public class ExistingEmailException extends RuntimeException{
    public ExistingEmailException() {super("The email exists");};

    public ExistingEmailException(String message) {super(message);};
}
