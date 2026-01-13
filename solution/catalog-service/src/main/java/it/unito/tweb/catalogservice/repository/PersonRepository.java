package it.unito.tweb.catalogservice.repository;

import it.unito.tweb.catalogservice.dto.StaffDTO;
import it.unito.tweb.catalogservice.model.Person;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PersonRepository extends JpaRepository<Person, Integer> {

    @Query(value = """
        SELECT p.person_mal_id as id, 
               p.name as name, 
               p.image_url as image, 
               w.position as position
        FROM person_details p
        JOIN person_anime_works w ON p.person_mal_id = w.person_mal_id
        WHERE w.anime_mal_id = CAST(:animeId AS TEXT) 
        ORDER BY w.position ASC
        LIMIT 20
        """, nativeQuery = true)
    List<StaffDTO> findStaffByAnimeId(@Param("animeId") Long animeId);
}