package com.spil.salesorder.controller;

import com.spil.salesorder.dto.ItemDTO;
import com.spil.salesorder.service.interfaces.ItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/items")
@RequiredArgsConstructor
public class ItemController {

    private final ItemService itemService;

    @GetMapping
    public ResponseEntity<List<ItemDTO>> getAllItems() {
        return ResponseEntity.ok(itemService.getAllItems());
    }

    @GetMapping("/{itemCode}")
    public ResponseEntity<ItemDTO> getItemByCode(@PathVariable String itemCode) {
        return ResponseEntity.ok(itemService.getItemByCode(itemCode));
    }
}
