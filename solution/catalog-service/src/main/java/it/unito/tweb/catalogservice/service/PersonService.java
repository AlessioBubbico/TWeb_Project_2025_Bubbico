package it.unito.tweb.catalogservice.service;

import it.unito.tweb.catalogservice.dto.CharacterVoiceDTO;
import it.unito.tweb.catalogservice.dto.PersonFullDTO;
import it.unito.tweb.catalogservice.dto.StaffDTO;
import it.unito.tweb.catalogservice.dto.WorkDTO;
import it.unito.tweb.catalogservice.model.Person;
import it.unito.tweb.catalogservice.repository.PersonRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class PersonService {

    private final PersonRepository personRepository;

    @Autowired
    public PersonService(PersonRepository personRepository) {
        this.personRepository = personRepository;
    }

    /**
     * Retrieve a list of staff members associated with a specific anime by its ID.
     * @param animeId Unique ID of the anime.
     * @return List of StaffDTO representing the staff members.
     */
    public List<StaffDTO> getStaffByAnimeId(Long animeId) {
        return personRepository.findStaffByAnimeId(animeId);
    }
    /**
     * Retrieve detailed information about a person by their unique ID.
     * @param id Unique ID of the person.
     * @return Optional containing the found person or empty if not found.
     */
    public Optional<Person> getPersonById(Integer id) {
        return personRepository.findById(id);
    }

    /**
     * Retrieve full details of a person, including alternate names and associated works.
     * @param id Unique ID of the person.
     * @return PersonFullDTO containing all details of the person.
     */
    public PersonFullDTO getPersonFullDetails(Integer id) {

        Person person = personRepository.findById(id).orElse(null);
        if (person == null) return null;

        List<String> altNames = personRepository.findAlternateNames(id);
        List<WorkDTO> staffWorks = personRepository.findStaffWorks(id);
        List<WorkDTO> voiceWorks = personRepository.findVoiceWorks(id);

        return new PersonFullDTO(person, altNames, staffWorks, voiceWorks);
    }

    /**
     * Retrieve a list of voice actors associated with a specific character by its ID.
     * FILTERS DUPLICATES (same person appearing multiple times).
     * @param charId Unique ID of the character.
     * @return List of CharacterVoiceDTO representing the voice actors.
     */
    public List<CharacterVoiceDTO> getVoiceActors(Integer charId) {

        List<CharacterVoiceDTO> rawList = personRepository.findVoiceActorsByCharacterId(charId);

        return rawList.stream()
                .collect(Collectors.toMap(
                        CharacterVoiceDTO::getId,
                        dto -> dto,
                        (existing, replacement) -> existing
                ))
                .values()
                .stream()
                .collect(Collectors.toList());
    }
}