package it.unito.tweb.catalogservice.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import it.unito.tweb.catalogservice.model.Character;
import it.unito.tweb.catalogservice.repository.CharacterRepository;
import it.unito.tweb.catalogservice.service.CharacterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/characters")
@Tag(name = "Character", description = "API for character catalog")
public class CharacterController {

    private final CharacterService characterService;

    @Autowired
    public CharacterController(CharacterService characterService) {
        this.characterService = characterService;
    }

    // GET /api/characters/{id}
    /**
     * Retrieve detailed information about a character by its unique ID.
     * @param id Unique ID of the character.
     * @return ResponseEntity containing the found character or NOT FOUND status.
     */
    @Operation(summary = "Get character details by ID")
    @GetMapping("/{id}")
    public ResponseEntity<Character> getCharacterById(@PathVariable Integer id) {
        return characterService.getCharacterById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}