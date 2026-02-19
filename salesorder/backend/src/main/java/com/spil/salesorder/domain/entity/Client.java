package com.spil.salesorder.domain.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "client")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Client {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, length = 150)
    private String name;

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
}
