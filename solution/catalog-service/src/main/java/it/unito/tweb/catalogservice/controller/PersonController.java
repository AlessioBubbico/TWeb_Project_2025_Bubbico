package it.unito.tweb.catalogservice.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import it.unito.tweb.catalogservice.dto.CharacterVoiceDTO;
import it.unito.tweb.catalogservice.dto.PersonFullDTO;
import it.unito.tweb.catalogservice.model.Person;
import it.unito.tweb.catalogservice.service.PersonService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/persons")
@Tag(name = "Person", description = "API for person catalog")
public class PersonController {

    private final PersonService personService;

    @Autowired
    public PersonController(PersonService personService) {
        this.personService = personService;
    }

    /**
     * Get FULL details of a person by their ID.
     * @param id Unique ID of the person.
     * @return ResponseEntity containing PersonFullDTO or 404 if not found.
     */
    @Operation(summary = "Get FULL person details by ID")
    @GetMapping("/{id}")
    public ResponseEntity<PersonFullDTO> getPersonById(@PathVariable Integer id) {
        PersonFullDTO fullData = personService.getPersonFullDetails(id);

        if (fullData == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(fullData);
    }

    /**
     * Get voice actors associated with a person by their ID.
     * @param id Unique ID of the person.
     * @return ResponseEntity containing a list of CharacterVoiceDTO.
     */
    @Operation(summary = "Get voice actors by person ID")
    @GetMapping("/{id}/voices")
    public ResponseEntity<List<CharacterVoiceDTO>> getCharacterVoices(@PathVariable Integer id) {
        return ResponseEntity.ok(personService.getVoiceActors(id));
    }
}