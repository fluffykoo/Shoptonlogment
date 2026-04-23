package com.example.shoptonlogement_user_service.messaging;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Set;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserEvent {
    private String type;   // INSCRIPTION
    private String email;
    private Set<String> roles;
}
