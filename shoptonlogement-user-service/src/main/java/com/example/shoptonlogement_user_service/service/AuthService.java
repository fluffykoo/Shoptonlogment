package com.example.shoptonlogement_user_service.service;
import com.example.shoptonlogement_user_service.dto.RegisterDTO;
import com.example.shoptonlogement_user_service.dto.RegisterResponse;
import com.example.shoptonlogement_user_service.dto.LoginDTO;
import com.example.shoptonlogement_user_service.dto.LoginResponse;


public interface AuthService {
    RegisterResponse register(RegisterDTO registerDTO);
    LoginResponse login(LoginDTO loginDTO);
}
