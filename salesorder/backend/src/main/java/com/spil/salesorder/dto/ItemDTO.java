package com.spil.salesorder.dto;

import lombok.*;
import java.math.BigDecimal;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ItemDTO {
    private String itemCode;
    private String description;
    private BigDecimal price;
}
