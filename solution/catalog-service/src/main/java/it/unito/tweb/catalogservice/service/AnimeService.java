package it.unito.tweb.catalogservice.service;


import it.unito.tweb.catalogservice.model.Anime;
import it.unito.tweb.catalogservice.repository.AnimeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AnimeService {

    private final AnimeRepository animeRepository;

    @Autowired
    public AnimeService(AnimeRepository animeRepository) {
        this.animeRepository = animeRepository;
    }

    /**
     * GET /anime/: List top anime with pagination.
     * @param pageNumber Page number for pagination.
     * @param pageSize Number of anime per page.
     * @return Page of anime sorted by score in descending order.
     * */
    public Page<Anime> getAnimePage(int pageNumber, int pageSize) {
        Pageable pageable = PageRequest.of(pageNumber, pageSize, Sort.by("score").descending());
        return animeRepository.findAll(pageable);
    }

    /**
     * GET /anime/{id}: Retrieve an anime by ID.
     * @param id ID of the anime to be retrieved.
     * @return ResponseEntity containing the found anime or NOT FOUND status.
     */
    public Anime getAnimeById(Integer id) {
        return animeRepository.findById(id).orElse(null);

    }

    /**
     * GET /anime/search?title={title}: Search anime by title.
     * @param title Title of the anime to search for.
     * @return List of anime matching the title.
     */
    public List<Anime> getAnimeByTitle(String title) {
        return animeRepository.findByTitleContainingIgnoreCase(title);
    }
}
