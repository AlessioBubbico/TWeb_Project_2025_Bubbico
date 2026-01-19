package it.unito.tweb.catalogservice.repository;

import it.unito.tweb.catalogservice.dto.CharacterVoiceDTO;
import it.unito.tweb.catalogservice.dto.StaffDTO;
import it.unito.tweb.catalogservice.dto.WorkDTO;
import it.unito.tweb.catalogservice.model.Person;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PersonRepository extends JpaRepository<Person, Integer> {

    /* Retrieves a list of staff members associated with a specific anime by its ID.
     * The query joins the person_details and person_anime_works tables to fetch
     * the relevant information, ordering the results by the staff member's position.
     *
     * @param animeId The ID of the anime for which to retrieve staff members.
     * @return A list of StaffDTO objects containing staff member details.
     */
    @Query(value = """
        SELECT p.person_mal_id as id, 
               p.name as name, 
               p.image_url as image, 
               w.position as position
        FROM person_details p
        JOIN person_anime_works w ON p.person_mal_id = w.person_mal_id
        WHERE w.anime_mal_id = CAST(:animeId AS TEXT) 
        ORDER BY w.position ASC
        """, nativeQuery = true)
    List<StaffDTO> findStaffByAnimeId(@Param("animeId") Long animeId);

    /* Retrieves a list of alternate names for a specific person by their ID.
     *
     * @param personId The ID of the person for whom to retrieve alternate names.
     * @return A list of alternate names as strings.
     */
    @Query(value = "SELECT alt_name FROM person_alternate_names WHERE person_mal_id = :personId", nativeQuery = true)
    List<String> findAlternateNames(@Param("personId") Integer personId);

    /* Retrieves a list of works associated with a specific staff member by their ID.
     * The query joins the person_anime_works and anime tables to fetch
     * the relevant information, ordering the results by the anime title.
     *
     * @param personId The ID of the staff member for whom to retrieve works.
     * @return A list of WorkDTO objects containing work details.
     */
    @Query(value = """
        SELECT a.title as title, 
               a.image_url as image, 
               w.position as role, 
               a.mal_id as animeId
        FROM person_anime_works w
        JOIN details a ON CAST(w.anime_mal_id AS INTEGER) = a.mal_id
        WHERE w.person_mal_id = :personId
        ORDER BY a.title ASC
        LIMIT 50
        """, nativeQuery = true)
    List<WorkDTO> findStaffWorks(@Param("personId") Integer personId);

    /* Retrieves a list of voice acting works associated with a specific person by their ID.
     * The query joins the person_voice_works, anime, and characters tables to fetch
     * the relevant information, ordering the results by role and anime title.
     *
     * @param personId The ID of the person for whom to retrieve voice works.
     * @return A list of WorkDTO objects containing voice work details.
     */
    @Query(value = """
        SELECT a.title || ' (' || c.name || ')' as title, 
               c.image as image, 
               w.role as role, 
               a.mal_id as animeId
        FROM person_voice_works w
        JOIN details a ON w.anime_mal_id = a.mal_id
        JOIN characters c ON w.character_mal_id = c.character_mal_id
        WHERE w.person_mal_id = :personId
        ORDER BY w.role ASC, a.title ASC
        LIMIT 50
        """, nativeQuery = true)
    List<WorkDTO> findVoiceWorks(@Param("personId") Integer personId);

    /* Retrieves voice actors for a specific character.
     * Joins person_voice_works with person_details.
     * Orders results by language.
     *
     */
    @Query(value = """
        SELECT w.language as language,
               p.person_mal_id as id,
               p.name as name,
               p.image_url as image
        FROM person_voice_works w
        JOIN person_details p ON w.person_mal_id = p.person_mal_id
        WHERE w.character_mal_id = :charId
        ORDER BY w.language ASC
        """, nativeQuery = true)
    List<CharacterVoiceDTO> findVoiceActorsByCharacterId(@Param("charId") Integer charId);
}