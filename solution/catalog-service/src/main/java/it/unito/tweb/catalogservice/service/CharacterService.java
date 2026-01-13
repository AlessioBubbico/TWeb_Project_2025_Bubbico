package it.unito.tweb.catalogservice.service;

import it.unito.tweb.catalogservice.dto.CharacterRoleDTO;
import it.unito.tweb.catalogservice.repository.CharacterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import it.unito.tweb.catalogservice.model.Character;
import java.util.List;
import java.util.Optional;

@Service
public class CharacterService {

    private final CharacterRepository characterRepository;

    @Autowired
    public CharacterService(CharacterRepository characterRepository) {
        this.characterRepository = characterRepository;
    }

    /**
     * GET /anime/{id}/characters: Retrieve characters by anime ID.
     * @param animeId ID of the anime.
     * @return List of CharacterRoleDTO associated with the anime.
     * */
    public List<CharacterRoleDTO> getCharactersByAnimeId(Long animeId) {
        return characterRepository.findCharactersByAnimeId(animeId);
    }

    /**
     * GET /api/characters/{id}: Retrieve character details by ID.
     * @param id Unique ID of the character.
     * @return Optional containing the found character or empty if not found.
     * */
    public Optional<Character> getCharacterById(Integer id) {
        return characterRepository.findById(id);
    }
}