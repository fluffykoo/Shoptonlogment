package com.example.shoptonlogement_logement_service.repository;

import com.example.shoptonlogement_logement_service.entity.Logement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface LogementRepository extends JpaRepository<Logement, Long> {

    @Query("""
            SELECT l
            FROM Logement l
            WHERE (:type IS NULL OR lower(l.type) = lower(:type))
              AND (:ville IS NULL OR lower(l.ville) LIKE lower(concat('%', :ville, '%')))
              AND (:budgetMax IS NULL OR l.budget <= :budgetMax)
              AND l.disponible = true
            """)
    List<Logement> searchAvailable(
            @Param("type") String type,
            @Param("ville") String ville,
            @Param("budgetMax") BigDecimal budgetMax
    );
}
