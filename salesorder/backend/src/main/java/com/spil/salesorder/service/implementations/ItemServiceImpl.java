package com.spil.salesorder.service.implementations;

import com.spil.salesorder.domain.entity.Item;
import com.spil.salesorder.dto.ItemDTO;
import com.spil.salesorder.exception.ResourceNotFoundException;
import com.spil.salesorder.repository.ItemRepository;
import com.spil.salesorder.service.interfaces.ItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ItemServiceImpl implements ItemService {

    private final ItemRepository itemRepository;

    @Override
    public List<ItemDTO> getAllItems() {
        return itemRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public ItemDTO getItemByCode(String itemCode) {
        Item item = itemRepository.findById(itemCode)
                .orElseThrow(() -> new ResourceNotFoundException("Item not found with code: " + itemCode));
        return toDTO(item);
    }

    private ItemDTO toDTO(Item i) {
        return ItemDTO.builder()
                .itemCode(i.getItemCode())
                .description(i.getDescription())
                .price(i.getPrice())
                .build();
    }
}
