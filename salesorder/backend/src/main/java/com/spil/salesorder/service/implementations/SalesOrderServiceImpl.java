package com.spil.salesorder.service.implementations;

import com.spil.salesorder.domain.entity.Client;
import com.spil.salesorder.domain.entity.SalesOrder;
import com.spil.salesorder.domain.entity.SalesOrderLine;
import com.spil.salesorder.dto.SalesOrderDTO;
import com.spil.salesorder.dto.SalesOrderLineDTO;
import com.spil.salesorder.exception.BadRequestException;
import com.spil.salesorder.exception.ResourceNotFoundException;
import com.spil.salesorder.repository.ClientRepository;
import com.spil.salesorder.repository.SalesOrderRepository;
import com.spil.salesorder.service.interfaces.SalesOrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class SalesOrderServiceImpl implements SalesOrderService {

    private final SalesOrderRepository salesOrderRepository;
    private final ClientRepository clientRepository;

    @Override
    @Transactional(readOnly = true)
    public List<SalesOrderDTO> getAllOrders() {
        return salesOrderRepository.findAllWithLines()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public SalesOrderDTO getOrderById(Long id) {
        SalesOrder order = salesOrderRepository.findByIdWithLines(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sales order not found with id: " + id));
        return toDTO(order);
    }

    @Override
    public SalesOrderDTO createOrder(SalesOrderDTO dto) {
        if (salesOrderRepository.existsByInvoiceNo(dto.getInvoiceNo())) {
            throw new BadRequestException("Invoice number already exists: " + dto.getInvoiceNo());
        }
        SalesOrder order = buildEntity(new SalesOrder(), dto);
        return toDTO(salesOrderRepository.save(order));
    }

    @Override
    public SalesOrderDTO updateOrder(Long id, SalesOrderDTO dto) {
        SalesOrder existing = salesOrderRepository.findByIdWithLines(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sales order not found with id: " + id));

        // If invoice number changed, check uniqueness
        if (!existing.getInvoiceNo().equals(dto.getInvoiceNo())
                && salesOrderRepository.existsByInvoiceNo(dto.getInvoiceNo())) {
            throw new BadRequestException("Invoice number already exists: " + dto.getInvoiceNo());
        }

        buildEntity(existing, dto);
        return toDTO(salesOrderRepository.save(existing));
    }

    @Override
    public void deleteOrder(Long id) {
        if (!salesOrderRepository.existsById(id)) {
            throw new ResourceNotFoundException("Sales order not found with id: " + id);
        }
        salesOrderRepository.deleteById(id);
    }

    // ─── Helpers ────────────────────────────────────────────────────────────

    private SalesOrder buildEntity(SalesOrder order, SalesOrderDTO dto) {
        order.setInvoiceNo(dto.getInvoiceNo());
        order.setInvoiceDate(dto.getInvoiceDate());
        order.setReferenceNo(dto.getReferenceNo());
        order.setNote(dto.getNote());
        order.setCustomerName(dto.getCustomerName());
        order.setAddress1(dto.getAddress1());
        order.setAddress2(dto.getAddress2());
        order.setAddress3(dto.getAddress3());
        order.setSuburb(dto.getSuburb());
        order.setState(dto.getState());
        order.setPostCode(dto.getPostCode());

        if (dto.getClientId() != null) {
            Client client = clientRepository.findById(dto.getClientId()).orElse(null);
            order.setClient(client);
        }

        // Build lines with calculations
        AtomicInteger lineNum = new AtomicInteger(1);
        List<SalesOrderLine> lines = new ArrayList<>();
        BigDecimal totalExcl = BigDecimal.ZERO;
        BigDecimal totalTax = BigDecimal.ZERO;
        BigDecimal totalIncl = BigDecimal.ZERO;

        for (SalesOrderLineDTO lineDTO : dto.getLines()) {
            BigDecimal qty = lineDTO.getQuantity() != null ? lineDTO.getQuantity() : BigDecimal.ZERO;
            BigDecimal price = lineDTO.getPrice() != null ? lineDTO.getPrice() : BigDecimal.ZERO;
            BigDecimal taxRate = lineDTO.getTaxRate() != null ? lineDTO.getTaxRate() : BigDecimal.ZERO;

            BigDecimal exclAmt = qty.multiply(price).setScale(2, RoundingMode.HALF_UP);
            BigDecimal taxAmt = exclAmt.multiply(taxRate).divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
            BigDecimal inclAmt = exclAmt.add(taxAmt);

            SalesOrderLine line = SalesOrderLine.builder()
                    .salesOrder(order)
                    .lineNumber(lineNum.getAndIncrement())
                    .itemCode(lineDTO.getItemCode())
                    .description(lineDTO.getDescription())
                    .note(lineDTO.getNote())
                    .quantity(qty)
                    .price(price)
                    .taxRate(taxRate)
                    .exclAmount(exclAmt)
                    .taxAmount(taxAmt)
                    .inclAmount(inclAmt)
                    .build();
            lines.add(line);

            totalExcl = totalExcl.add(exclAmt);
            totalTax = totalTax.add(taxAmt);
            totalIncl = totalIncl.add(inclAmt);
        }

        order.setLines(lines);
        order.setTotalExcl(totalExcl);
        order.setTotalTax(totalTax);
        order.setTotalIncl(totalIncl);
        return order;
    }

    private SalesOrderDTO toDTO(SalesOrder o) {
        List<SalesOrderLineDTO> lineDTOs = o.getLines().stream()
                .map(l -> SalesOrderLineDTO.builder()
                        .id(l.getId())
                        .lineNumber(l.getLineNumber())
                        .itemCode(l.getItemCode())
                        .description(l.getDescription())
                        .note(l.getNote())
                        .quantity(l.getQuantity())
                        .price(l.getPrice())
                        .taxRate(l.getTaxRate())
                        .exclAmount(l.getExclAmount())
                        .taxAmount(l.getTaxAmount())
                        .inclAmount(l.getInclAmount())
                        .build())
                .collect(Collectors.toList());

        return SalesOrderDTO.builder()
                .id(o.getId())
                .invoiceNo(o.getInvoiceNo())
                .invoiceDate(o.getInvoiceDate())
                .referenceNo(o.getReferenceNo())
                .note(o.getNote())
                .clientId(o.getClient() != null ? o.getClient().getId() : null)
                .customerName(o.getCustomerName())
                .address1(o.getAddress1())
                .address2(o.getAddress2())
                .address3(o.getAddress3())
                .suburb(o.getSuburb())
                .state(o.getState())
                .postCode(o.getPostCode())
                .totalExcl(o.getTotalExcl())
                .totalTax(o.getTotalTax())
                .totalIncl(o.getTotalIncl())
                .lines(lineDTOs)
                .build();
    }
}
