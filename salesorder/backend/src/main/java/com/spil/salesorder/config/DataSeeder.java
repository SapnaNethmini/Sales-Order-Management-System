package com.spil.salesorder.config;

import com.spil.salesorder.domain.entity.Client;
import com.spil.salesorder.domain.entity.Item;
import com.spil.salesorder.repository.ClientRepository;
import com.spil.salesorder.repository.ItemRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final ClientRepository clientRepository;
    private final ItemRepository itemRepository;

    @Override
    public void run(String... args) {
        seedClients();
        seedItems();
    }

    private void seedClients() {
        if (clientRepository.count() > 0) return;
        log.info("Seeding clients...");
        clientRepository.saveAll(List.of(
            Client.builder().name("Acme Corporation").address1("123 Main Street").address2("Suite 400").suburb("Melbourne").state("VIC").postCode("3000").build(),
            Client.builder().name("Global Tech Ltd").address1("55 Collins Street").address2("Level 12").suburb("Sydney").state("NSW").postCode("2000").build(),
            Client.builder().name("Pacific Traders").address1("88 Queen Street").address3("PO Box 99").suburb("Brisbane").state("QLD").postCode("4000").build(),
            Client.builder().name("StarLink Solutions").address1("7 Bourke Road").address2("Building B").suburb("Perth").state("WA").postCode("6000").build(),
            Client.builder().name("Horizon Retail").address1("34 King William St").suburb("Adelaide").state("SA").postCode("5000").build()
        ));
        log.info("Clients seeded.");
    }

    private void seedItems() {
        if (itemRepository.count() > 0) return;
        log.info("Seeding items...");
        itemRepository.saveAll(List.of(
            Item.builder().itemCode("ITM001").description("Laptop Pro 15\"").price(new BigDecimal("1499.00")).build(),
            Item.builder().itemCode("ITM002").description("Wireless Mouse").price(new BigDecimal("49.99")).build(),
            Item.builder().itemCode("ITM003").description("USB-C Hub 7-Port").price(new BigDecimal("89.99")).build(),
            Item.builder().itemCode("ITM004").description("Mechanical Keyboard").price(new BigDecimal("129.00")).build(),
            Item.builder().itemCode("ITM005").description("27\" 4K Monitor").price(new BigDecimal("699.00")).build(),
            Item.builder().itemCode("ITM006").description("Webcam HD 1080p").price(new BigDecimal("79.99")).build(),
            Item.builder().itemCode("ITM007").description("External SSD 1TB").price(new BigDecimal("159.00")).build(),
            Item.builder().itemCode("ITM008").description("Noise Cancelling Headphones").price(new BigDecimal("249.00")).build()
        ));
        log.info("Items seeded.");
    }
}
