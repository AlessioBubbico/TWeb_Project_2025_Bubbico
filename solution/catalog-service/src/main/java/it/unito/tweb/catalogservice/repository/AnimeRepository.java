package it.unito.tweb.catalogservice.repository;

import it.unito.tweb.catalogservice.model.Anime;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AnimeRepository extends JpaRepository<Anime, Integer> {

    List<Anime> findAll();

    Optional<Anime> findById(Integer id);

    List<Anime> findByTitleContainingIgnoreCase(String title);
}
