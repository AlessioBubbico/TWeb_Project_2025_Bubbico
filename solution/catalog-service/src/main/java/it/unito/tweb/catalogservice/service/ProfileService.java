package it.unito.tweb.catalogservice.service;

import it.unito.tweb.catalogservice.model.Profile;
import it.unito.tweb.catalogservice.repository.ProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ProfileService {

    private final ProfileRepository profileRepository;

    @Autowired
    public ProfileService(ProfileRepository profileRepository) {
        this.profileRepository = profileRepository;
    }

    /**
     * GET /profiles/: List profiles with pagination.
     * @param page Page number for pagination.
     * @param size Number of profiles per page.
     * @return Page of profiles.
     * */
    public Page<Profile> getProfiles(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return profileRepository.findAll(pageable);
    }

    /**
     * GET /profiles/search?usernames={usernames}: Retrieve profiles by usernames.
     * @param usernames List of usernames to search for.
     * @return List of profiles matching the usernames.
     */
    public List<Profile> getProfilesByUsernames(List<String> usernames) {
        return profileRepository.findAllByUsernameIn(usernames);
    }

    /**
     * GET /profiles/{username}: Retrieve a profile by username.
     * @param username Username of the profile to be retrieved.
     * @return Profile matching the username.
     */

    public Profile getProfileByUsername(String username) {
        return profileRepository.findById(username)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Profile not found"));
    }
}
