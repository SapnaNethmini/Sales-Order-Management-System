package com.spil.salesorder.service.implementations;

import com.spil.salesorder.domain.entity.Client;
import com.spil.salesorder.dto.ClientDTO;
import com.spil.salesorder.exception.ResourceNotFoundException;
import com.spil.salesorder.repository.ClientRepository;
import com.spil.salesorder.service.interfaces.ClientService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ClientServiceImpl implements ClientService {

    private final ClientRepository clientRepository;

    @Override
    public List<ClientDTO> getAllClients() {
        return clientRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public ClientDTO getClientById(Long id) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Client not found with id: " + id));
        return toDTO(client);
    }

    private ClientDTO toDTO(Client c) {
        return ClientDTO.builder()
                .id(c.getId())
                .name(c.getName())
                .address1(c.getAddress1())
                .address2(c.getAddress2())
                .address3(c.getAddress3())
                .suburb(c.getSuburb())
                .state(c.getState())
                .postCode(c.getPostCode())
                .build();
    }
}
