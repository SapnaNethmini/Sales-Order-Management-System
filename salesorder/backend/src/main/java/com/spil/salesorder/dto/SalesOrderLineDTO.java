package com.spil.salesorder.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.*;
import java.math.BigDecimal;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SalesOrderLineDTO {
    private Long id;
    private Integer lineNumber;
    private String itemCode;
    private String description;
    private String note;

    @NotNull
    @Positive
    private BigDecimal quantity;

    @NotNull
    @Positive
    private BigDecimal price;

    private BigDecimal taxRate;

    // Calculated — returned by server, ignored on input
    private BigDecimal exclAmount;
    private BigDecimal taxAmount;
    private BigDecimal inclAmount;
}
