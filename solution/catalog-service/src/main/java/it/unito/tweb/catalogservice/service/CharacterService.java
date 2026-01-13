package it.unito.tweb.catalogservice.service;

import it.unito.tweb.catalogservice.dto.CharacterRoleDTO;
import it.unito.tweb.catalogservice.repository.CharacterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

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
}