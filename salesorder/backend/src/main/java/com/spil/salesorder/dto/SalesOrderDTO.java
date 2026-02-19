package com.spil.salesorder.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SalesOrderDTO {
    private Long id;

    @NotBlank
    private String invoiceNo;

    @NotNull
    private LocalDate invoiceDate;

    private String referenceNo;
    private String note;

    private Long clientId;

    @NotBlank
    private String customerName;

    private String address1;
    private String address2;
    private String address3;
    private String suburb;
    private String state;
    private String postCode;

    // Calculated totals — returned by server
    private BigDecimal totalExcl;
    private BigDecimal totalTax;
    private BigDecimal totalIncl;

    @Valid
    @NotNull
    private List<SalesOrderLineDTO> lines;
}
