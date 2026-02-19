package com.spil.salesorder.service.interfaces;

import com.spil.salesorder.dto.ItemDTO;
import java.util.List;

public interface ItemService {
    List<ItemDTO> getAllItems();
    ItemDTO getItemByCode(String itemCode);
}
