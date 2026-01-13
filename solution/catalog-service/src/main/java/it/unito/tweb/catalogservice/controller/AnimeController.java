package it.unito.tweb.catalogservice.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import it.unito.tweb.catalogservice.dto.CharacterRoleDTO;
import it.unito.tweb.catalogservice.model.Anime;
import it.unito.tweb.catalogservice.service.AnimeService;
import it.unito.tweb.catalogservice.service.CharacterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import it.unito.tweb.catalogservice.service.PersonService;
import it.unito.tweb.catalogservice.dto.StaffDTO;
import java.util.List;

@RestController
@RequestMapping("/api/anime")
@Tag(name = "Anime", description = "API for anime catalog")
public class AnimeController {

    private final AnimeService animeService;
    private final CharacterService characterService;
    private final PersonService personService;

    @Autowired
    public AnimeController(AnimeService animeService,
                           CharacterService characterService,
                           PersonService personService) {
        this.animeService = animeService;
        this.characterService = characterService;
        this.personService = personService;
    }

    /**
     * GET /
     * Returns a paginated list of top-rated anime.
     * @param page Page number for pagination (default is 0).
     * @param size Number of anime per page (default is 10).
     * @return Page of anime sorted by score in descending order.
     */
    @Operation(summary = "Home Page Anime", description = "Returns a paginated list of top-rated anime.")
    @GetMapping
    public Page<Anime> getAnimePage(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return animeService.getAnimePage(page, size);
    }

    /**
     * GET /api/anime/id
     * Retrieve detailed information about an anime by its unique ID (mal_id).
     * @param id Unique ID of the anime (mal_id).
     * @return ResponseEntity containing the found anime or NOT FOUND status.
     *
     */
    @Operation(
            summary = "Anime Details by ID",
            description = "Retrieve detailed information about an anime by its unique ID (mal_id)."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Found Anime details"),
            @ApiResponse(responseCode = "404", description = "Not Found: No anime exists with the provided ID")
    })
    @GetMapping("/{id}")
    public ResponseEntity<Anime> getAnimeById(@PathVariable Integer id) {
        Anime anime = animeService.getAnimeById(id);

        if (anime != null) {
            return new ResponseEntity<>(anime, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

    }

    /**
     * GET /api/anime/search
     * Search for anime by title, allowing case-insensitive and partial matches.
     * @param title Title of the anime to search for.
     * @return List of anime matching the title (can be empty if no matches found).
     */
    @Operation(
            summary = "Title-based Anime Search",
            description = "Search for anime by title, returning a list of matching results.(case-insensitive and partial matches allowed)"
    )
    @ApiResponse(responseCode = "200", description = "List of anime matching the title (can be empty if no matches found)")
    @GetMapping("/search")
    public List<Anime> searchAnime(@RequestParam String title) {
        return animeService.getAnimeByTitle(title);
    }

    /**
     * GET /api/anime/{id}/characters
     * Retrieve characters for a specific anime.
     * @param id Unique ID of the anime (mal_id).
     * @return List of characters with their roles associated with the anime.
     */
    @Operation(summary = "Get characters for an anime", description = "Returns a list of characters with their roles.")
    @ApiResponse(responseCode = "200", description = "List of characters with their roles associated with the anime")
    @GetMapping("/{id}/characters")
    public ResponseEntity<List<CharacterRoleDTO>> getAnimeCharacters(@PathVariable Long id) {
        List<CharacterRoleDTO> characters = characterService.getCharactersByAnimeId(id);
        return ResponseEntity.ok(characters);
    }

    @Operation(summary = "Get staff for an anime")
    @ApiResponse(responseCode = "200", description = "List of staff members associated with the anime")
    @GetMapping("/{id}/staff")
    public ResponseEntity<List<StaffDTO>> getAnimeStaff(@PathVariable Long id) {
        List<StaffDTO> staff = personService.getStaffByAnimeId(id);
        return ResponseEntity.ok(staff);
    }
}
