package it.unito.tweb.catalogservice.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import it.unito.tweb.catalogservice.model.Profile;
import it.unito.tweb.catalogservice.service.ProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/api/profiles")
@Tag(name = "Profiles", description = "API for managing user profiles")
public class ProfileController {

    private final ProfileService profileService;

    @Autowired
    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    /**
     * POST /api/profiles/search
     * Retrieve profiles by usernames.
     * @param usernames List of usernames to search for.
     * @return ResponseEntity containing the list of profiles matching the usernames.
     */
    @Operation(
            summary = "Find profiles by usernames",
            description = "Returns a list of profiles matching the provided usernames.",
            requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
                    description = "Array of usernames to search for",
                    required = true,
                    content = @Content(
                            mediaType = "application/json",
                            array = @ArraySchema(schema = @Schema(type = "string")),
                            examples = {
                                    @ExampleObject(
                                            name = "1. fake users (Demo)",
                                            value = "[\"NarutoFan\", \"Sakura88\"]",
                                            summary = "not real names, just for demo purposes"
                                    ),
                                    @ExampleObject(
                                            name = "2. real users",
                                            value = "[\"ishimori\", \"Rins_\"]",
                                            summary = "real usernames from my database"
                                    ),
                                    @ExampleObject(
                                            name = "3. empty list",
                                            value = "[]",
                                            summary = "empty list case"
                                    )
                            }


                    )
            )
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "List of profiles found",
                    content = @Content(mediaType = "application/json",
                            array = @ArraySchema(schema = @Schema(implementation = Profile.class)))),
            @ApiResponse(responseCode = "400", description = "Request body is missing or invalid")
    })
    @PostMapping("/searchProfiles")
    public ResponseEntity<List<Profile>> getProfilesByUsernames(@RequestBody List<String> usernames) {
        if(usernames == null || usernames.isEmpty()) {
            return ResponseEntity.ok(Collections.emptyList());
        }
        List<Profile> profiles = profileService.getProfilesByUsernames(usernames);
        return ResponseEntity.ok(profiles);
    }

    /**
     * GET /api/profiles/{username}
     * Retrieve a profile by username.
     * @param username Username of the profile to be retrieved.
     * @return ResponseEntity containing the found profile.
     */
    @Operation(
            summary = "Retrieve profile by username",
            description = "Returns the profile matching the provided username."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Profile found",
                    content = @Content(mediaType = "application/json", schema = @Schema(implementation = Profile.class))),
            @ApiResponse(responseCode = "404", description = "Profile not found")
    })
    @GetMapping("/{username}")
    public ResponseEntity<Profile> getProfileByUsername(@PathVariable String username) {
        Profile profile = profileService.getProfileByUsername(username);
        return ResponseEntity.ok(profile);
    }

}
