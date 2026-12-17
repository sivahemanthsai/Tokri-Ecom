package com.tokri.repository;

import com.tokri.entity.Order;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.math.BigDecimal;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    @EntityGraph(attributePaths = {"items", "items.product"})
    List<Order> findByUserEmailOrderByCreatedAtDesc(String email);

    long countByUserEmail(String email);

    @Query("select coalesce(sum(o.total), 0) from Order o where o.user.email = :email")
    BigDecimal sumTotalByUserEmail(@Param("email") String email);
}
