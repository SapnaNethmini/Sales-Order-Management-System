package com.spil.salesorder.repository;

import com.spil.salesorder.domain.entity.SalesOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SalesOrderRepository extends JpaRepository<SalesOrder, Long> {

    boolean existsByInvoiceNo(String invoiceNo);

    @Query("SELECT so FROM SalesOrder so LEFT JOIN FETCH so.lines ORDER BY so.id DESC")
    List<SalesOrder> findAllWithLines();

    @Query("SELECT so FROM SalesOrder so LEFT JOIN FETCH so.lines WHERE so.id = :id")
    Optional<SalesOrder> findByIdWithLines(Long id);
}
