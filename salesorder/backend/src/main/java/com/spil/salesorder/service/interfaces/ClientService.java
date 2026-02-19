package com.spil.salesorder.service.interfaces;

import com.spil.salesorder.dto.ClientDTO;
import java.util.List;

public interface ClientService {
    List<ClientDTO> getAllClients();
    ClientDTO getClientById(Long id);
}
