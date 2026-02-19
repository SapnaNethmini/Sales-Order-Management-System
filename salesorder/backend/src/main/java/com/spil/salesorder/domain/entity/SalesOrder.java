package com.spil.salesorder.domain.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "sales_order")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SalesOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "invoice_no", nullable = false, unique = true, length = 50)
    private String invoiceNo;

    @Column(name = "invoice_date", nullable = false)
    private LocalDate invoiceDate;

    @Column(name = "reference_no", length = 100)
    private String referenceNo;

    @Column(name = "note", columnDefinition = "TEXT")
    private String note;

    // Snapshot of customer info at time of order
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "client_id")
    private Client client;

    @Column(name = "customer_name", nullable = false, length = 150)
    private String customerName;

    @Column(name = "address1", length = 200)
    private String address1;

    @Column(name = "address2", length = 200)
    private String address2;

    @Column(name = "address3", length = 200)
    private String address3;

    @Column(name = "suburb", length = 100)
    private String suburb;

    @Column(name = "state", length = 50)
    private String state;

    @Column(name = "post_code", length = 20)
    private String postCode;

    @Column(name = "total_excl", precision = 14, scale = 2)
    private BigDecimal totalExcl;

    @Column(name = "total_tax", precision = 14, scale = 2)
    private BigDecimal totalTax;

    @Column(name = "total_incl", precision = 14, scale = 2)
    private BigDecimal totalIncl;

    @OneToMany(mappedBy = "salesOrder", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    @Builder.Default
    private List<SalesOrderLine> lines = new ArrayList<>();

    // Helper to keep bidirectional sync
    public void setLines(List<SalesOrderLine> lines) {
        this.lines.clear();
        if (lines != null) {
            lines.forEach(l -> l.setSalesOrder(this));
            this.lines.addAll(lines);
        }
    }
}
