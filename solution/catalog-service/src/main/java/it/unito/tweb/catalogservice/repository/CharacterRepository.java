package it.unito.tweb.catalogservice.repository;

import it.unito.tweb.catalogservice.dto.CharacterRoleDTO;
import it.unito.tweb.catalogservice.model.Character;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CharacterRepository extends JpaRepository<Character, Integer> {

    @Query(value = """
        SELECT c.character_mal_id as id, 
               c.name as name, 
               c.image as image, 
               w.role as role
        FROM characters c
        JOIN character_anime_works w ON c.character_mal_id = w.character_mal_id
        WHERE w.anime_mal_id = :animeId
        ORDER BY w.role ASC, c.name ASC
        LIMIT 20
        """, nativeQuery = true)
    List<CharacterRoleDTO> findCharactersByAnimeId(@Param("animeId") Long animeId);
}
