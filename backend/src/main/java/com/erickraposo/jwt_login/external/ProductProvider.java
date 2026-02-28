package com.erickraposo.jwt_login.external;

import com.erickraposo.jwt_login.dto.external.ExternalProductDTO;

import java.util.List;

public interface ProductProvider {

    List<ExternalProductDTO> getProducts();

}
