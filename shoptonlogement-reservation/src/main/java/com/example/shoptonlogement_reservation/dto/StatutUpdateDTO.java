package com.example.shoptonlogement_reservation.dto;

import com.example.shoptonlogement_reservation.entity.Statut;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StatutUpdateDTO {

    @NotNull(message = "Le statut est obligatoire")
    private Statut statut; // ACCEPTE ou REFUSE
}